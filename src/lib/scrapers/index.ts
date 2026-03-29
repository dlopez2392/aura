import type { ScrapingSource } from "../../generated/prisma/client";
import type { ScrapedItem, Scraper } from "./base";
import { DEFAULT_HEADERS, MAX_ITEMS } from "./base";
import { etsyScraper } from "./etsy";
import { designMilkScraper } from "./designmilk";
import { unsplashScraper } from "./unsplash";
import * as cheerio from "cheerio";

export type { ScrapedItem } from "./base";

const scrapersByName: Record<string, Scraper> = {
  etsy: etsyScraper,
  designmilk: designMilkScraper,
  "design-milk": designMilkScraper,
  unsplash: unsplashScraper,
};

function resolveConfig(source: ScrapingSource): Record<string, any> {
  if (!source.config) return {};
  try {
    return JSON.parse(source.config);
  } catch {
    return {};
  }
}

function resolveScraper(source: ScrapingSource): Scraper | null {
  // Match by source name (case-insensitive, stripped)
  const key = source.name.toLowerCase().replace(/[^a-z0-9-]/g, "");
  if (scrapersByName[key]) return scrapersByName[key];

  // Match by URL hostname
  try {
    const hostname = new URL(source.url).hostname.replace("www.", "");
    if (hostname.includes("etsy")) return etsyScraper;
    if (hostname.includes("design-milk") || hostname.includes("designmilk"))
      return designMilkScraper;
    if (hostname.includes("unsplash")) return unsplashScraper;
  } catch {
    // invalid URL, ignore
  }

  return null;
}

/**
 * Generic HTML scraper fallback for sources without a dedicated scraper.
 */
async function genericScrape(
  url: string,
  config: Record<string, any>,
): Promise<ScrapedItem[]> {
  try {
    const response = await fetch(url, { headers: DEFAULT_HEADERS });
    if (!response.ok) return [];

    const html = await response.text();
    const $ = cheerio.load(html);
    const items: ScrapedItem[] = [];

    const selectors = [
      "article",
      "[class*='card']",
      "[class*='post']",
      "[class*='item']",
    ];

    let $elements = $(selectors[0]);
    for (const selector of selectors) {
      const $try = $(selector);
      if ($try.length > 0) {
        $elements = $try;
        break;
      }
    }

    $elements.each((_i, el) => {
      if (items.length >= MAX_ITEMS) return false;

      const $el = $(el);
      const $link = $el.find("a").first();
      const $img = $el.find("img").first();

      const title =
        $el.find("h2, h3, h4").first().text().trim() ||
        $img.attr("alt")?.trim() ||
        "";
      const href = $link.attr("href") || "";
      const sourceUrl = href.startsWith("http")
        ? href
        : href
          ? new URL(href, url).toString()
          : url;
      const imageUrl = $img.attr("src") || $img.attr("data-src") || "";

      if (!title || !imageUrl) return;

      items.push({
        title,
        description: $el.find("p").first().text().trim() || title,
        imageUrl: imageUrl.startsWith("http")
          ? imageUrl
          : new URL(imageUrl, url).toString(),
        sourceUrl,
        author: config.defaultAuthor || "",
        tags: config.tags || [],
        category: config.category || "general",
        price: null,
        currency: null,
        contentType: "real",
      });
    });

    return items;
  } catch (error) {
    console.error(`Generic scraper error for ${url}:`, error);
    return [];
  }
}

/**
 * Run the appropriate scraper for a given ScrapingSource record.
 * Returns an array of ScrapedItem results (empty on failure).
 */
export async function scrapeSource(
  source: ScrapingSource,
): Promise<ScrapedItem[]> {
  if (!source.enabled) {
    console.log(`Scraping source "${source.name}" is disabled, skipping.`);
    return [];
  }

  const scraper = resolveScraper(source);
  const config = resolveConfig(source);

  if (!scraper) {
    console.warn(
      `No dedicated scraper for "${source.name}", using generic scraper.`,
    );
    return genericScrape(source.url, config);
  }

  try {
    const items = await scraper.scrape(source.url, config);
    console.log(`Scraped ${items.length} items from "${source.name}"`);
    return items;
  } catch (error) {
    console.error(`Error scraping source "${source.name}":`, error);
    return [];
  }
}

/**
 * Assign a quality/completeness score (0-100) to a scraped item.
 *
 * Scoring breakdown:
 *   - Has non-empty imageUrl:       +30
 *   - Image URL uses HTTPS:         +5
 *   - Has title (> 5 chars):        +20
 *   - Has description (> 20 chars): +15
 *   - Has price:                    +10
 *   - Has author:                   +10
 *   - Has at least one tag:         +5
 *   - Has sourceUrl:                +5
 */
export function scorePin(item: ScrapedItem): number {
  let score = 0;

  if (item.imageUrl && item.imageUrl.length > 0) {
    score += 30;
    if (item.imageUrl.startsWith("https://")) {
      score += 5;
    }
  }

  if (item.title && item.title.length > 5) {
    score += 20;
  }

  if (item.description && item.description.length > 20) {
    score += 15;
  }

  if (item.price !== null && item.price > 0) {
    score += 10;
  }

  if (item.author && item.author.length > 0) {
    score += 10;
  }

  if (item.tags && item.tags.length > 0) {
    score += 5;
  }

  if (item.sourceUrl && item.sourceUrl.length > 0) {
    score += 5;
  }

  return Math.min(score, 100);
}
