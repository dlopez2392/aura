import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { scrapeSource, scorePin } from "@/lib/scrapers";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const { sourceId } = body as { sourceId?: string };

    // Get the sources to scrape
    let sources;
    if (sourceId) {
      const source = await prisma.scrapingSource.findUnique({
        where: { id: sourceId },
      });
      if (!source) {
        return NextResponse.json(
          { error: "Source not found" },
          { status: 404 }
        );
      }
      sources = [source];
    } else {
      sources = await prisma.scrapingSource.findMany({
        where: { enabled: true },
      });
    }

    let totalScraped = 0;

    for (const source of sources) {
      const items = await scrapeSource(source);

      for (const item of items) {
        const score = scorePin(item);

        await prisma.pin.create({
          data: {
            title: item.title,
            description: item.description || null,
            imageUrl: item.imageUrl,
            sourceUrl: item.sourceUrl,
            sourceName: source.name,
            author: item.author || null,
            tags: JSON.stringify(item.tags || []),
            contentType: item.contentType || "real",
            status: "pending",
            matchScore: score,
            category: item.category || null,
            price: item.price ?? null,
            currency: item.currency || null,
            sourceId: source.id,
          },
        });
      }

      // Update source metadata
      await prisma.scrapingSource.update({
        where: { id: source.id },
        data: {
          lastScraped: new Date(),
          pinCount: { increment: items.length },
        },
      });

      totalScraped += items.length;
    }

    return NextResponse.json({
      scraped: totalScraped,
      sources: sources.length,
    });
  } catch (error) {
    console.error("POST /api/scrape error:", error);
    return NextResponse.json(
      { error: "Failed to scrape sources" },
      { status: 500 }
    );
  }
}
