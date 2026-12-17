import { jsonError, jsonOk } from "@/lib/api";
import { requireAuth } from "@/lib/auth/helpers";
import { prisma } from "@/lib/prisma";
import { AppError } from "@/lib/errors";

type RouteContext = { params: Promise<{ itemId: string }> };

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const user = await requireAuth();
    const { itemId } = await context.params;

    const wishlistItem = await prisma.wishlistItem.findUnique({
      where: {
        userId_itemId: {
          userId: user.id,
          itemId,
        },
      },
    });

    if (!wishlistItem) {
      throw new AppError(404, "Item not in wishlist");
    }

    await prisma.wishlistItem.delete({
      where: {
        userId_itemId: {
          userId: user.id,
          itemId,
        },
      },
    });

    return jsonOk({ success: true });
  } catch (error) {
    return jsonError(error);
  }
}
