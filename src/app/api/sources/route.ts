import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  try {
    const sources = await prisma.scrapingSource.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        _count: { select: { pins: true } },
      },
    });

    return NextResponse.json(sources);
  } catch (error) {
    console.error("GET /api/sources error:", error);
    return NextResponse.json(
      { error: "Failed to fetch sources" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const source = await prisma.scrapingSource.create({
      data: {
        name: body.name,
        url: body.url,
        type: body.type || "scrape",
        enabled: body.enabled ?? true,
        interval: body.interval || 360,
        config: JSON.stringify(body.config || {}),
      },
    });

    return NextResponse.json(source, { status: 201 });
  } catch (error) {
    console.error("POST /api/sources error:", error);
    return NextResponse.json(
      { error: "Failed to create source" },
      { status: 500 }
    );
  }
}
