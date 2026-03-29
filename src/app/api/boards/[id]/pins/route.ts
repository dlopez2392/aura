import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: boardId } = await params;
    const body = await request.json();
    const { pinId } = body;

    if (!pinId) {
      return NextResponse.json(
        { error: "pinId is required" },
        { status: 400 }
      );
    }

    // Verify board and pin exist
    const [board, pin] = await Promise.all([
      prisma.board.findUnique({ where: { id: boardId } }),
      prisma.pin.findUnique({ where: { id: pinId } }),
    ]);

    if (!board) {
      return NextResponse.json(
        { error: "Board not found" },
        { status: 404 }
      );
    }
    if (!pin) {
      return NextResponse.json(
        { error: "Pin not found" },
        { status: 404 }
      );
    }

    const boardPin = await prisma.boardPin.create({
      data: { boardId, pinId },
    });

    return NextResponse.json(boardPin, { status: 201 });
  } catch (error) {
    // Handle unique constraint violation (pin already on board)
    if (
      error instanceof Error &&
      error.message.includes("Unique constraint")
    ) {
      return NextResponse.json(
        { error: "Pin is already on this board" },
        { status: 409 }
      );
    }
    console.error("POST /api/boards/[id]/pins error:", error);
    return NextResponse.json(
      { error: "Failed to add pin to board" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: boardId } = await params;
    const body = await request.json();
    const { pinId } = body;

    if (!pinId) {
      return NextResponse.json(
        { error: "pinId is required" },
        { status: 400 }
      );
    }

    await prisma.boardPin.delete({
      where: {
        boardId_pinId: { boardId, pinId },
      },
    });

    return NextResponse.json({ deleted: true });
  } catch (error) {
    console.error("DELETE /api/boards/[id]/pins error:", error);
    return NextResponse.json(
      { error: "Failed to remove pin from board" },
      { status: 500 }
    );
  }
}
