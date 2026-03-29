import * as cheerio from "cheerio";
import {
  type Scraper,
  type ScrapedItem,
  DEFAULT_HEADERS,
  MAX_ITEMS,
} from "./base";

function parsePrice(raw: string): {
  price: number | null;
  currency: string | null;
} {
  if (!raw) return { price: null, currency: null };

  const currencyMatch = raw.match(/([A-Z]{3})/);
  const numberMatch = raw.replace(/[^0-9.,]/g, "").replace(/,/g, "");
  const price = parseFloat(numberMatch);

  return {
    price: Number.isFinite(price) ? price : null,
    currency: currencyMatch ? currencyMatch[1] : "USD",
  };
}

export const etsyScraper: Scraper = {
  async scrape(url: string, config: Record<string, any>): Promise<ScrapedItem[]> {
    try {
      const targetUrl = url || "https://www.etsy.com/search?q=handmade+woodworking";
      const response = await fetch(targetUrl, { headers: DEFAULT_HEADERS });

      if (!response.ok) {
        console.error(`Etsy scraper: HTTP ${response.status} from ${targetUrl}`);
        return [];
      }

      const html = await response.text();
      const $ = cheerio.load(html);
      const items: ScrapedItem[] = [];

      // Etsy search result listings
      const listingSelectors = [
        "[data-search-results] .wt-grid__item-xs-6",
        ".search-listings-group .js-merch-stash-check-listing",
        "[data-search-results] li",
        ".wt-list-unstyled > li",
      ];

      const combinedSelector = listingSelectors.join(", ");
      let $listings = $(combinedSelector);

      // Pick the first selector that matched if combined gives too many
      if ($listings.length === 0) {
        $listings = $("a[href*='/listing/']").closest("li, div[class]");
      } else {
        // Use the most specific selector that has results
        for (const selector of listingSelectors) {
          const $try = $(selector);
          if ($try.length > 0) {
            $listings = $try;
            break;
          }
        }
      }

      $listings.each((_i, el) => {
        if (items.length >= MAX_ITEMS) return false;

        const $el = $(el);

        // Extract link and title
        const $link =
          $el.find("a[href*='/listing/']").first() ||
          $el.find("a").first();
        const href = $link.attr("href") || "";
        const listingUrl = href.startsWith("http")
          ? href.split("?")[0]
          : href
            ? `https://www.etsy.com${href.split("?")[0]}`
            : "";

        if (!listingUrl) return;

        // Title from various possible elements
        const title =
          $el.find("h3").first().text().trim() ||
          $el.find("h2").first().text().trim() ||
          $el.find("[class*='title']").first().text().trim() ||
          $link.attr("title")?.trim() ||
          $el.find("img").first().attr("alt")?.trim() ||
          "";

        if (!title) return;

        // Image
        const $img = $el.find("img").first();
        const imageUrl =
          $img.attr("src") || $img.attr("data-src") || "";

        // Price
        const $price = $el.find("[class*='price'], .currency-value, span.wt-text-title-01").first();
        const { price, currency } = parsePrice($price.text().trim());

        // Seller / shop name
        const author =
          $el.find("[class*='shop-name'], [class*='seller']").first().text().trim() ||
          config.defaultAuthor ||
          "";

        // Tags from data attributes or category labels
        const tags: string[] = [];
        const tagText = $el.find("[class*='tag'], [class*='badge']").first().text().trim();
        if (tagText) tags.push(tagText);
        if (config.searchQuery) tags.push(config.searchQuery);

        items.push({
          title,
          description: title,
          imageUrl,
          sourceUrl: listingUrl,
          author,
          tags,
          category: config.category || "handmade",
          price,
          currency,
          contentType: "real",
        });
      });

      // Secondary approach: look for JSON-LD structured data
      if (items.length === 0) {
        $('script[type="application/ld+json"]').each((_i, el) => {
          if (items.length >= MAX_ITEMS) return false;
          try {
            const json = JSON.parse($(el).text());
            const products = Array.isArray(json) ? json : json["@graph"] || [json];
            for (const product of products) {
              if (items.length >= MAX_ITEMS) break;
              if (product["@type"] !== "Product") continue;

              const offers = product.offers || {};
              const priceVal = parseFloat(offers.price);

              items.push({
                title: product.name || "",
                description: product.description || product.name || "",
                imageUrl: Array.isArray(product.image)
                  ? product.image[0]
                  : product.image || "",
                sourceUrl: product.url || targetUrl,
                author: product.brand?.name || "",
                tags: config.searchQuery ? [config.searchQuery] : [],
                category: config.category || "handmade",
                price: Number.isFinite(priceVal) ? priceVal : null,
                currency: offers.priceCurrency || "USD",
                contentType: "real",
              });
            }
          } catch {
            // ignore malformed JSON-LD
          }
        });
      }

      return items;
    } catch (error) {
      console.error("Etsy scraper error:", error);
      return [];
    }
  },
};
