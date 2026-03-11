import { db } from "@/lib/db";
import type { CreateSaleInput } from "@/types";

export async function getSalesByProduct(productId: number) {
  return db.sale.findMany({
    where: { productId },
    orderBy: { soldAt: "desc" },
  });
}

export async function getAllSales(filters?: {
  productId?: number;
  status?: string;
  from?: Date;
  to?: Date;
}) {
  return db.sale.findMany({
    where: {
      ...(filters?.productId && { productId: filters.productId }),
      ...(filters?.status && { status: filters.status as any }),
      ...(filters?.from || filters?.to
        ? {
            soldAt: {
              ...(filters.from && { gte: filters.from }),
              ...(filters.to && { lte: filters.to }),
            },
          }
        : {}),
    },
    include: { product: { select: { title: true, sku: true, asin: true } } },
    orderBy: { soldAt: "desc" },
  });
}

export async function createSale(data: CreateSaleInput) {
  const profit =
    data.salePrice * data.quantity -
    data.cogs * data.quantity -
    data.amazonFees -
    (data.shippingCost ?? 0) -
    (data.otherCosts ?? 0);

  return db.$transaction(async (tx) => {
    const sale = await tx.sale.create({
      data: {
        productId: data.productId,
        orderId: data.orderId,
        quantity: data.quantity,
        salePrice: data.salePrice,
        channel: data.channel,
        cogs: data.cogs,
        amazonFees: data.amazonFees,
        shippingCost: data.shippingCost ?? 0,
        otherCosts: data.otherCosts ?? 0,
        feeBreakdown: data.feeBreakdown ?? undefined,
        profit,
        soldAt: data.soldAt ?? new Date(),
      },
    });

    // Create corresponding inventory outbound movement
    await tx.inventoryMovement.create({
      data: {
        productId: data.productId,
        type: "OUTBOUND",
        quantity: -data.quantity,
        unitCost: data.cogs,
        reference: data.orderId,
        notes: `Sale ${data.orderId}`,
      },
    });

    // Update denormalized stock
    await tx.product.update({
      where: { id: data.productId },
      data: { stockOnHand: { decrement: data.quantity } },
    });

    return sale;
  });
}

export async function updateSaleStatus(id: number, status: string) {
  return db.sale.update({
    where: { id },
    data: { status: status as any },
  });
}
