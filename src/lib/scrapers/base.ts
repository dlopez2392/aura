export interface ScrapedItem {
  title: string;
  description: string;
  imageUrl: string;
  sourceUrl: string;
  author: string;
  tags: string[];
  category: string;
  price: number | null;
  currency: string | null;
  contentType: "real" | "ai";
}

export interface Scraper {
  scrape(url: string, config: Record<string, any>): Promise<ScrapedItem[]>;
}

export const DEFAULT_HEADERS: Record<string, string> = {
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
  Accept:
    "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
  "Accept-Language": "en-US,en;q=0.9",
};

export const MAX_ITEMS = 20;
