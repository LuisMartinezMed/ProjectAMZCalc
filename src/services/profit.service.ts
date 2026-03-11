import { db } from "@/lib/db";
import type { ProfitSummary } from "@/types";

/**
 * Calculate profit summary for a date range, optionally filtered by product.
 */
export async function getProfitSummary(filters?: {
  productId?: number;
  from?: Date;
  to?: Date;
}): Promise<ProfitSummary> {
  const where = {
    ...(filters?.productId && { productId: filters.productId }),
    ...(filters?.from || filters?.to
      ? {
          soldAt: {
            ...(filters?.from && { gte: filters.from }),
            ...(filters?.to && { lte: filters.to }),
          },
        }
      : {}),
    status: { notIn: ["CANCELLED" as const, "RETURNED" as const] },
  };

  const sales = await db.sale.findMany({ where });

  const totalRevenue = sales.reduce(
    (sum, s) => sum + Number(s.salePrice) * s.quantity,
    0
  );
  const totalCogs = sales.reduce(
    (sum, s) => sum + Number(s.cogs) * s.quantity,
    0
  );
  const totalAmazonFees = sales.reduce(
    (sum, s) => sum + Number(s.amazonFees),
    0
  );
  const totalShipping = sales.reduce(
    (sum, s) => sum + Number(s.shippingCost),
    0
  );
  const totalOtherCosts = sales.reduce(
    (sum, s) => sum + Number(s.otherCosts),
    0
  );
  const unitsSold = sales.reduce((sum, s) => sum + s.quantity, 0);

  // Get expenses in the same period
  const expenseWhere = {
    ...(filters?.productId && { productId: filters.productId }),
    ...(filters?.from || filters?.to
      ? {
          date: {
            ...(filters?.from && { gte: filters.from }),
            ...(filters?.to && { lte: filters.to }),
          },
        }
      : {}),
  };

  const expenses = await db.expense.findMany({ where: expenseWhere });
  const totalExpenses = expenses.reduce((sum, e) => sum + Number(e.amount), 0);

  const grossProfit =
    totalRevenue - totalCogs - totalAmazonFees - totalShipping - totalOtherCosts;
  const netProfit = grossProfit - totalExpenses;
  const marginPercent = totalRevenue > 0 ? (netProfit / totalRevenue) * 100 : 0;

  return {
    totalRevenue: round2(totalRevenue),
    totalCogs: round2(totalCogs),
    totalAmazonFees: round2(totalAmazonFees),
    totalShipping: round2(totalShipping),
    totalOtherCosts: round2(totalOtherCosts),
    totalExpenses: round2(totalExpenses),
    grossProfit: round2(grossProfit),
    netProfit: round2(netProfit),
    marginPercent: round2(marginPercent),
    unitsSold,
  };
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}
