import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const status = searchParams.get("status");
    const contentType = searchParams.get("contentType");
    const category = searchParams.get("category");
    const search = searchParams.get("search");
    const limit = parseInt(searchParams.get("limit") || "20", 10);
    const offset = parseInt(searchParams.get("offset") || "0", 10);

    const where: Record<string, unknown> = {};

    if (status) where.status = status;
    if (contentType) where.contentType = contentType;
    if (category) where.category = category;
    if (search) {
      where.OR = [
        { title: { contains: search } },
        { description: { contains: search } },
        { tags: { contains: search } },
      ];
    }

    const [pins, total] = await Promise.all([
      prisma.pin.findMany({
        where,
        take: limit,
        skip: offset,
        orderBy: { createdAt: "desc" },
      }),
      prisma.pin.count({ where }),
    ]);

    return NextResponse.json({ pins, total, limit, offset });
  } catch (error) {
    console.error("GET /api/pins error:", error);
    return NextResponse.json(
      { error: "Failed to fetch pins" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const pin = await prisma.pin.create({
      data: {
        title: body.title,
        description: body.description || null,
        imageUrl: body.imageUrl,
        sourceUrl: body.sourceUrl,
        sourceName: body.sourceName,
        author: body.author || null,
        tags: JSON.stringify(body.tags || []),
        contentType: body.contentType || "real",
        status: body.status || "pending",
        matchScore: body.matchScore ?? null,
        category: body.category || null,
        price: body.price ?? null,
        currency: body.currency || null,
        sourceId: body.sourceId || null,
      },
    });

    return NextResponse.json(pin, { status: 201 });
  } catch (error) {
    console.error("POST /api/pins error:", error);
    return NextResponse.json(
      { error: "Failed to create pin" },
      { status: 500 }
    );
  }
}
