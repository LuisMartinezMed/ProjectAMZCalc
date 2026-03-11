import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...\n");

  // ─── 1. Categories ──────────────────────────────────────
  const healthCategory = await prisma.category.upsert({
    where: { slug: "health-and-personal-care" },
    update: {},
    create: {
      name: "Health & Personal Care",
      slug: "health-and-personal-care",
      description: "Health, beauty, and personal care products",
    },
  });

  const deodorantsCategory = await prisma.category.upsert({
    where: { slug: "deodorants-and-antiperspirants" },
    update: {},
    create: {
      name: "Deodorants & Antiperspirants",
      slug: "deodorants-and-antiperspirants",
      description: "Deodorants, antiperspirants, and body sprays",
      parentId: healthCategory.id,
    },
  });

  console.log("✅ Categories created:");
  console.log(`   - ${healthCategory.name} (id: ${healthCategory.id})`);
  console.log(`     └─ ${deodorantsCategory.name} (id: ${deodorantsCategory.id})`);

  // ─── 2. Product ─────────────────────────────────────────
  const mitchum = await prisma.product.upsert({
    where: { sku: "MITCH-GEL-UNSC-225" },
    update: {},
    create: {
      sku: "MITCH-GEL-UNSC-225",
      asin: "B00JKHR4P8",
      title: "Mitchum Men Gel Antiperspirant Unscented 2.25 Oz",
      description:
        "Mitchum Men Advanced Gel Anti-Perspirant & Deodorant, Unscented, 2.25 oz. Provides 48-hour odor and wetness protection.",
      basePrice: 3.50, // Purchase / sourcing cost
      salePrice: 8.99, // Amazon listing price
      categoryId: deodorantsCategory.id,
      attributes: {
        brand: "Mitchum",
        size: "2.25 oz",
        format: "Gel",
        scent: "Unscented",
        gender: "Men",
        protection_hours: 48,
      },
      isActive: true,
    },
  });

  console.log(`\n✅ Product created:`);
  console.log(`   - ${mitchum.title}`);
  console.log(`     SKU: ${mitchum.sku} | ASIN: ${mitchum.asin}`);
  console.log(`     Cost: $${mitchum.basePrice} → Sale: $${mitchum.salePrice}`);

  // ─── 3. Initial Inventory (100 units inbound) ──────────
  const inbound = await prisma.inventoryMovement.create({
    data: {
      productId: mitchum.id,
      type: "INBOUND",
      quantity: 100,
      unitCost: 3.50,
      notes: "Initial inventory shipment to FBA warehouse",
      reference: "PO-2026-001",
    },
  });

  // Update stock on product
  await prisma.product.update({
    where: { id: mitchum.id },
    data: { stockOnHand: 100 },
  });

  console.log(`\n✅ Inventory: ${inbound.quantity} units inbound @ $${inbound.unitCost}/unit`);

  // ─── 4. Sample Sales ───────────────────────────────────
  const sale1 = await prisma.sale.create({
    data: {
      productId: mitchum.id,
      orderId: "111-2345678-9012345",
      quantity: 2,
      salePrice: 8.99,
      channel: "FBA",
      status: "DELIVERED",
      cogs: 3.50,
      amazonFees: 4.57, // referral fee ($1.35) + FBA fee ($3.22)
      shippingCost: 0, // FBA handles shipping
      otherCosts: 0.25, // Packaging/prep
      feeBreakdown: {
        referralFee: 1.35,
        fbaFee: 3.22,
      },
      // profit = (8.99 * 2) - (3.50 * 2) - 4.57 - 0 - 0.25 = 17.98 - 7.00 - 4.57 - 0.25 = 6.16
      profit: 6.16,
      soldAt: new Date("2026-03-01T14:30:00Z"),
    },
  });

  const sale2 = await prisma.sale.create({
    data: {
      productId: mitchum.id,
      orderId: "111-3456789-0123456",
      quantity: 1,
      salePrice: 8.99,
      channel: "FBA",
      status: "SHIPPED",
      cogs: 3.50,
      amazonFees: 4.57,
      shippingCost: 0,
      otherCosts: 0.15,
      feeBreakdown: {
        referralFee: 1.35,
        fbaFee: 3.22,
      },
      // profit = 8.99 - 3.50 - 4.57 - 0.15 = 0.77
      profit: 0.77,
      soldAt: new Date("2026-03-05T10:15:00Z"),
    },
  });

  // Create outbound movements for sales
  await prisma.inventoryMovement.createMany({
    data: [
      {
        productId: mitchum.id,
        type: "OUTBOUND",
        quantity: -2,
        unitCost: 3.50,
        reference: sale1.orderId,
        notes: `Sale ${sale1.orderId}`,
      },
      {
        productId: mitchum.id,
        type: "OUTBOUND",
        quantity: -1,
        unitCost: 3.50,
        reference: sale2.orderId,
        notes: `Sale ${sale2.orderId}`,
      },
    ],
  });

  // Update stock: 100 - 2 - 1 = 97
  await prisma.product.update({
    where: { id: mitchum.id },
    data: { stockOnHand: 97 },
  });

  console.log(`\n✅ Sales created:`);
  console.log(`   - Order ${sale1.orderId}: ${sale1.quantity} units → profit $${sale1.profit}`);
  console.log(`   - Order ${sale2.orderId}: ${sale2.quantity} unit  → profit $${sale2.profit}`);

  // ─── 5. Sample Expense ─────────────────────────────────
  await prisma.expense.create({
    data: {
      productId: mitchum.id,
      category: "shipping_to_fba",
      amount: 12.50,
      description: "UPS shipping to Amazon FBA warehouse (initial shipment)",
      date: new Date("2026-02-25T00:00:00Z"),
    },
  });

  console.log(`\n✅ Expense: $12.50 shipping to FBA warehouse`);

  // ─── Summary ───────────────────────────────────────────
  console.log("\n" + "═".repeat(50));
  console.log("🎉 Seed complete!");
  console.log("═".repeat(50));
  console.log(`   Categories: 2 (1 parent, 1 child)`);
  console.log(`   Products:   1 (Mitchum Gel Antiperspirant)`);
  console.log(`   Inventory:  97 units on hand (100 in - 3 sold)`);
  console.log(`   Sales:      2 orders (3 units, $6.93 total profit)`);
  console.log(`   Expenses:   1 ($12.50 shipping)`);
  console.log("═".repeat(50));
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error("❌ Seed failed:", e);
    await prisma.$disconnect();
    process.exit(1);
  });
