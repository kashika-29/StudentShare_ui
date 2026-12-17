import { jsonError, jsonOk, readJsonBody } from "@/lib/api";
import { requireAuth } from "@/lib/auth/helpers";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { AppError } from "@/lib/errors";

export async function GET(request: Request) {
  try {
    const user = await requireAuth();
    const wishlistItems = await prisma.wishlistItem.findMany({
      where: { userId: user.id },
      include: {
        item: {
          include: {
            category: true,
            images: true,
            owner: {
              select: {
                id: true,
                name: true,
                hostel: true,
              },
            },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return jsonOk({ items: wishlistItems.map((wi) => wi.item) });
  } catch (error) {
    return jsonError(error);
  }
}

export async function POST(request: Request) {
  try {
    const user = await requireAuth();
    const body = await readJsonBody(request);
    const { itemId } = body;

    if (!itemId) {
      return NextResponse.json({ error: "Item ID is required" }, { status: 400 });
    }

    // Check if item exists
    const item = await prisma.item.findUnique({
      where: { id: itemId },
    });

    if (!item) {
      throw new AppError(404, "Item not found");
    }

    // Check if already in wishlist
    const existing = await prisma.wishlistItem.findUnique({
      where: {
        userId_itemId: {
          userId: user.id,
          itemId,
        },
      },
    });

    if (existing) {
      throw new AppError(400, "Item already in wishlist");
    }

    // Add to wishlist
    const wishlistItem = await prisma.wishlistItem.create({
      data: {
        userId: user.id,
        itemId,
      },
    });

    return jsonOk({ wishlistItem }, 201);
  } catch (error) {
    return jsonError(error);
  }
}
