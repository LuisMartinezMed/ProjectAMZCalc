import { db } from "@/lib/db";
import type { CreateInventoryMovementInput } from "@/types";

export async function getMovementsByProduct(productId: number) {
  return db.inventoryMovement.findMany({
    where: { productId },
    orderBy: { createdAt: "desc" },
  });
}

export async function createMovement(data: CreateInventoryMovementInput) {
  // Use a transaction to atomically create the movement and update stock
  return db.$transaction(async (tx) => {
    const movement = await tx.inventoryMovement.create({
      data: {
        productId: data.productId,
        type: data.type,
        quantity: data.quantity,
        unitCost: data.unitCost,
        notes: data.notes,
        reference: data.reference,
      },
    });

    // Update denormalized stock count
    await tx.product.update({
      where: { id: data.productId },
      data: { stockOnHand: { increment: data.quantity } },
    });

    return movement;
  });
}

export async function getInventorySummary() {
  const products = await db.product.findMany({
    where: { isActive: true },
    select: {
      id: true,
      title: true,
      sku: true,
      stockOnHand: true,
      inventoryMovements: {
        select: { type: true, quantity: true, unitCost: true },
      },
    },
  });

  return products.map((p) => {
    const inbound = p.inventoryMovements
      .filter((m) => m.type === "INBOUND" || m.type === "RETURN")
      .reduce((sum, m) => sum + m.quantity, 0);

    const outbound = p.inventoryMovements
      .filter((m) => m.type === "OUTBOUND")
      .reduce((sum, m) => sum + Math.abs(m.quantity), 0);

    const inboundMovements = p.inventoryMovements.filter(
      (m) => m.type === "INBOUND"
    );
    const totalCost = inboundMovements.reduce(
      (sum, m) => sum + m.quantity * Number(m.unitCost),
      0
    );
    const totalUnits = inboundMovements.reduce((sum, m) => sum + m.quantity, 0);
    const averageCost = totalUnits > 0 ? totalCost / totalUnits : 0;

    return {
      productId: p.id,
      productTitle: p.title,
      sku: p.sku,
      stockOnHand: p.stockOnHand,
      totalInbound: inbound,
      totalOutbound: outbound,
      averageCost: Math.round(averageCost * 100) / 100,
      inventoryValue: Math.round(p.stockOnHand * averageCost * 100) / 100,
    };
  });
}
