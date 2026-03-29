import * as cheerio from "cheerio";
import {
  type Scraper,
  type ScrapedItem,
  DEFAULT_HEADERS,
  MAX_ITEMS,
} from "./base";

export const unsplashScraper: Scraper = {
  async scrape(url: string, config: Record<string, any>): Promise<ScrapedItem[]> {
    try {
      const searchQuery = config.searchQuery || "curated";
      const targetUrl =
        url || `https://unsplash.com/s/photos/${encodeURIComponent(searchQuery)}`;

      const response = await fetch(targetUrl, { headers: DEFAULT_HEADERS });

      if (!response.ok) {
        console.error(`Unsplash scraper: HTTP ${response.status} from ${targetUrl}`);
        return [];
      }

      const html = await response.text();
      const $ = cheerio.load(html);
      const items: ScrapedItem[] = [];

      // Approach 1: Parse Next.js / React hydration data
      $("script").each((_i, el) => {
        if (items.length >= MAX_ITEMS) return false;

        const scriptText = $(el).text();
        if (!scriptText.includes('"urls"') || !scriptText.includes('"user"')) return;

        // Try to extract JSON payloads containing photo data
        const photoPattern =
          /"id":"([^"]+)"[^}]*?"description":(null|"[^"]*?")[^}]*?"urls":\{[^}]*?"regular":"([^"]+)"[^}]*?"user":\{[^}]*?"name":"([^"]+)"/g;

        let match: RegExpExecArray | null;
        while ((match = photoPattern.exec(scriptText)) !== null) {
          if (items.length >= MAX_ITEMS) break;

          const [, id, rawDesc, imageUrl, photographer] = match;
          const description =
            rawDesc === "null" ? "" : rawDesc.replace(/^"|"$/g, "");

          items.push({
            title: description || `Photo by ${photographer}`,
            description: description || `Curated photography by ${photographer}`,
            imageUrl,
            sourceUrl: `https://unsplash.com/photos/${id}`,
            author: photographer,
            tags: [searchQuery, "photography"],
            category: config.category || searchQuery,
            price: null,
            currency: null,
            contentType: "real",
          });
        }
      });

      // Approach 2: Parse figure/img elements from the page
      if (items.length === 0) {
        const figureSelectors = [
          "figure[itemprop='image']",
          "[data-test='photo-grid-masonry'] figure",
          "[class*='photo'] figure",
          "figure a[href*='/photos/']",
          "a[href*='/photos/']",
        ];

        let $figures = $(figureSelectors[0]);
        for (const selector of figureSelectors) {
          const $try = $(selector);
          if ($try.length > 0) {
            $figures = $try;
            break;
          }
        }

        $figures.each((_i, el) => {
          if (items.length >= MAX_ITEMS) return false;

          const $el = $(el);
          const $link =
            $el.is("a") ? $el : $el.find("a[href*='/photos/']").first();
          const href = $link.attr("href") || "";
          const photoUrl = href.startsWith("http")
            ? href
            : href
              ? `https://unsplash.com${href}`
              : "";

          if (!photoUrl) return;

          const $img = $el.find("img").first();
          const imageUrl =
            $img.attr("src") ||
            $img.attr("srcset")?.split(",")[0]?.trim().split(" ")[0] ||
            "";
          const altText = $img.attr("alt") || "";

          // Photographer from nearby username link
          const photographer =
            $el
              .find("a[href*='/@'], a[rel='author']")
              .first()
              .text()
              .trim() ||
            $el.parent().find("a[href*='/@']").first().text().trim() ||
            "Unknown";

          items.push({
            title: altText || `Photo by ${photographer}`,
            description:
              altText || `Curated photography by ${photographer}`,
            imageUrl,
            sourceUrl: photoUrl,
            author: photographer,
            tags: [searchQuery, "photography"],
            category: config.category || searchQuery,
            price: null,
            currency: null,
            contentType: "real",
          });
        });
      }

      // Approach 3: JSON-LD
      if (items.length === 0) {
        $('script[type="application/ld+json"]').each((_i, el) => {
          if (items.length >= MAX_ITEMS) return false;
          try {
            const data = JSON.parse($(el).text());
            const images = Array.isArray(data) ? data : [data];
            for (const img of images) {
              if (items.length >= MAX_ITEMS) break;
              if (img["@type"] !== "ImageObject" && img["@type"] !== "Photograph")
                continue;

              items.push({
                title: img.name || img.caption || `Photo`,
                description: img.description || img.caption || "",
                imageUrl: img.contentUrl || img.thumbnailUrl || "",
                sourceUrl: img.url || targetUrl,
                author: img.author?.name || img.creator?.name || "Unknown",
                tags: [searchQuery, "photography"],
                category: config.category || searchQuery,
                price: null,
                currency: null,
                contentType: "real",
              });
            }
          } catch {
            // skip malformed JSON-LD
          }
        });
      }

      return items;
    } catch (error) {
      console.error("Unsplash scraper error:", error);
      return [];
    }
  },
};
