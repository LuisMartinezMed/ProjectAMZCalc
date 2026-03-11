import { db } from "@/lib/db";
import type { CreateExpenseInput } from "@/types";

export async function getAllExpenses(filters?: {
  productId?: number;
  category?: string;
  from?: Date;
  to?: Date;
}) {
  return db.expense.findMany({
    where: {
      ...(filters?.productId && { productId: filters.productId }),
      ...(filters?.category && { category: filters.category }),
      ...(filters?.from || filters?.to
        ? {
            date: {
              ...(filters?.from && { gte: filters.from }),
              ...(filters?.to && { lte: filters.to }),
            },
          }
        : {}),
    },
    include: { product: { select: { title: true, sku: true } } },
    orderBy: { date: "desc" },
  });
}

export async function createExpense(data: CreateExpenseInput) {
  return db.expense.create({
    data: {
      productId: data.productId,
      category: data.category,
      amount: data.amount,
      description: data.description,
      date: data.date,
    },
  });
}

export async function deleteExpense(id: number) {
  return db.expense.delete({ where: { id } });
}

export async function getExpenseSummaryByCategory(filters?: {
  from?: Date;
  to?: Date;
}) {
  const expenses = await db.expense.groupBy({
    by: ["category"],
    _sum: { amount: true },
    _count: { id: true },
    ...(filters?.from || filters?.to
      ? {
          where: {
            date: {
              ...(filters?.from && { gte: filters.from }),
              ...(filters?.to && { lte: filters.to }),
            },
          },
        }
      : {}),
    orderBy: { _sum: { amount: "desc" } },
  });

  return expenses.map((e) => ({
    category: e.category,
    totalAmount: Number(e._sum.amount ?? 0),
    count: e._count.id,
  }));
}
