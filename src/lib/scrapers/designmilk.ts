import * as cheerio from "cheerio";
import {
  type Scraper,
  type ScrapedItem,
  DEFAULT_HEADERS,
  MAX_ITEMS,
} from "./base";

const CATEGORY_KEYWORDS: Record<string, string[]> = {
  architecture: ["architecture", "building", "house", "facade", "structure"],
  interior: ["interior", "room", "furniture", "decor", "living", "bedroom", "kitchen"],
  design: ["design", "product", "art", "creative", "graphic", "typography"],
};

function detectCategory(text: string): string {
  const lower = text.toLowerCase();
  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    if (keywords.some((kw) => lower.includes(kw))) {
      return category;
    }
  }
  return "design";
}

async function scrapeRss(url: string, config: Record<string, any>): Promise<ScrapedItem[]> {
  const feedUrl = url.includes("/feed") ? url : `${url.replace(/\/$/, "")}/feed`;
  const response = await fetch(feedUrl, {
    headers: { ...DEFAULT_HEADERS, Accept: "application/rss+xml,application/xml,text/xml,*/*" },
  });

  if (!response.ok) return [];

  const xml = await response.text();
  const $ = cheerio.load(xml, { xmlMode: true });
  const items: ScrapedItem[] = [];

  $("item").each((_i, el) => {
    if (items.length >= MAX_ITEMS) return false;

    const $item = $(el);
    const title = $item.find("title").first().text().trim();
    const link = $item.find("link").first().text().trim();
    const description = $item.find("description").first().text().trim();
    const author =
      $item.find("dc\\:creator, creator").first().text().trim() ||
      $item.find("author").first().text().trim() ||
      "Design Milk";

    // Extract categories from the RSS item
    const tags: string[] = [];
    $item.find("category").each((_j, catEl) => {
      const cat = $(catEl).text().trim();
      if (cat) tags.push(cat);
    });

    // Extract image from content:encoded or description HTML
    let imageUrl = "";
    const contentEncoded = $item.find("content\\:encoded, encoded").first().text();
    const descHtml = contentEncoded || description;
    if (descHtml) {
      const $desc = cheerio.load(descHtml);
      const $img = $desc("img").first();
      imageUrl = $img.attr("src") || "";
    }

    // Try media:content or enclosure
    if (!imageUrl) {
      imageUrl =
        $item.find("media\\:content, content").attr("url") ||
        $item.find("enclosure").attr("url") ||
        "";
    }

    // Clean HTML from description to get plain text
    const plainDescription = cheerio.load(description).text().trim().slice(0, 300);

    const category = detectCategory(`${title} ${plainDescription} ${tags.join(" ")}`);

    items.push({
      title,
      description: plainDescription || title,
      imageUrl,
      sourceUrl: link,
      author,
      tags: tags.length > 0 ? tags : [category],
      category,
      price: null,
      currency: null,
      contentType: "real",
    });
  });

  return items;
}

async function scrapeHomepage(url: string, config: Record<string, any>): Promise<ScrapedItem[]> {
  const targetUrl = url || "https://design-milk.com";
  const response = await fetch(targetUrl, { headers: DEFAULT_HEADERS });

  if (!response.ok) return [];

  const html = await response.text();
  const $ = cheerio.load(html);
  const items: ScrapedItem[] = [];

  const articleSelectors = [
    "article",
    ".post",
    ".entry",
    ".blog-post",
    "[class*='post-item']",
  ];

  let $articles = $(articleSelectors[0]);
  for (const selector of articleSelectors) {
    const $try = $(selector);
    if ($try.length > 0) {
      $articles = $try;
      break;
    }
  }

  $articles.each((_i, el) => {
    if (items.length >= MAX_ITEMS) return false;

    const $el = $(el);

    const $titleLink =
      $el.find("h2 a, h3 a, .entry-title a, [class*='title'] a").first();
    const title =
      $titleLink.text().trim() ||
      $el.find("h2, h3, .entry-title").first().text().trim();
    const sourceUrl = $titleLink.attr("href") || "";

    if (!title || !sourceUrl) return;

    const $img = $el.find("img").first();
    const imageUrl =
      $img.attr("data-lazy-src") ||
      $img.attr("data-src") ||
      $img.attr("src") ||
      "";

    const description =
      $el.find(".entry-content, .excerpt, p").first().text().trim().slice(0, 300) ||
      title;

    const author =
      $el.find(".author, [class*='author'], [rel='author']").first().text().trim() ||
      "Design Milk";

    const tags: string[] = [];
    $el.find(".tag, [class*='tag'], [rel='tag']").each((_j, tagEl) => {
      const tag = $(tagEl).text().trim();
      if (tag) tags.push(tag);
    });

    const categoryText =
      $el.find(".category, [class*='cat']").first().text().trim() || "";
    const category = detectCategory(`${title} ${description} ${categoryText}`);

    items.push({
      title,
      description,
      imageUrl,
      sourceUrl,
      author,
      tags: tags.length > 0 ? tags : [category],
      category,
      price: null,
      currency: null,
      contentType: "real",
    });
  });

  return items;
}

export const designMilkScraper: Scraper = {
  async scrape(url: string, config: Record<string, any>): Promise<ScrapedItem[]> {
    try {
      // Try RSS first, fall back to homepage scraping
      const rssItems = await scrapeRss(url, config);
      if (rssItems.length > 0) return rssItems;

      return await scrapeHomepage(url, config);
    } catch (error) {
      console.error("Design Milk scraper error:", error);
      return [];
    }
  },
};
