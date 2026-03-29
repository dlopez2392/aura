import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

const DEFAULT_SOURCES = [
  {
    name: "Etsy Handmade",
    url: "https://www.etsy.com/search?q=handmade",
    type: "scrape",
    interval: 360,
    config: JSON.stringify({ searchQuery: "handmade", category: "handmade" }),
  },
  {
    name: "Etsy Woodworking",
    url: "https://www.etsy.com/search?q=woodworking+furniture",
    type: "scrape",
    interval: 360,
    config: JSON.stringify({
      searchQuery: "woodworking furniture",
      category: "woodworking",
    }),
  },
  {
    name: "Design Milk",
    url: "https://design-milk.com",
    type: "scrape",
    interval: 720,
    config: JSON.stringify({ category: "design" }),
  },
  {
    name: "Unsplash Architecture",
    url: "https://unsplash.com/s/photos/architecture",
    type: "scrape",
    interval: 720,
    config: JSON.stringify({
      category: "architecture",
      tags: ["architecture", "buildings"],
    }),
  },
  {
    name: "Unsplash Interior Design",
    url: "https://unsplash.com/s/photos/interior-design",
    type: "scrape",
    interval: 720,
    config: JSON.stringify({
      category: "interior-design",
      tags: ["interior", "design", "home"],
    }),
  },
];

export async function POST() {
  try {
    const existingCount = await prisma.scrapingSource.count();

    if (existingCount > 0) {
      return NextResponse.json(
        {
          message: "Sources already exist, skipping seed",
          count: existingCount,
        },
        { status: 200 }
      );
    }

    const created = await prisma.scrapingSource.createMany({
      data: DEFAULT_SOURCES,
    });

    const sources = await prisma.scrapingSource.findMany({
      orderBy: { createdAt: "asc" },
    });

    return NextResponse.json(
      { message: "Seeded default sources", count: created.count, sources },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/seed error:", error);
    return NextResponse.json(
      { error: "Failed to seed sources" },
      { status: 500 }
    );
  }
}
