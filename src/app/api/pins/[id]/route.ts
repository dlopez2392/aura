import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const pin = await prisma.pin.findUnique({
      where: { id },
      include: {
        source: true,
        boardPins: { include: { board: true } },
      },
    });

    if (!pin) {
      return NextResponse.json({ error: "Pin not found" }, { status: 404 });
    }

    return NextResponse.json(pin);
  } catch (error) {
    console.error("GET /api/pins/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to fetch pin" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    // Build update data from provided fields
    const data: Record<string, unknown> = {};
    if (body.status !== undefined) data.status = body.status;
    if (body.title !== undefined) data.title = body.title;
    if (body.description !== undefined) data.description = body.description;
    if (body.imageUrl !== undefined) data.imageUrl = body.imageUrl;
    if (body.sourceUrl !== undefined) data.sourceUrl = body.sourceUrl;
    if (body.sourceName !== undefined) data.sourceName = body.sourceName;
    if (body.author !== undefined) data.author = body.author;
    if (body.tags !== undefined) data.tags = JSON.stringify(body.tags);
    if (body.contentType !== undefined) data.contentType = body.contentType;
    if (body.matchScore !== undefined) data.matchScore = body.matchScore;
    if (body.category !== undefined) data.category = body.category;
    if (body.price !== undefined) data.price = body.price;
    if (body.currency !== undefined) data.currency = body.currency;

    const pin = await prisma.pin.update({
      where: { id },
      data,
    });

    return NextResponse.json(pin);
  } catch (error) {
    console.error("PATCH /api/pins/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update pin" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    await prisma.pin.delete({ where: { id } });

    return NextResponse.json({ deleted: true });
  } catch (error) {
    console.error("DELETE /api/pins/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to delete pin" },
      { status: 500 }
    );
  }
}
