import { NextRequest, NextResponse } from "next/server";
import { getAllExpenses, createExpense } from "@/services/expense.service";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const productId = searchParams.get("productId");
    const category = searchParams.get("category");
    const from = searchParams.get("from");
    const to = searchParams.get("to");

    const expenses = await getAllExpenses({
      productId: productId ? parseInt(productId) : undefined,
      category: category ?? undefined,
      from: from ? new Date(from) : undefined,
      to: to ? new Date(to) : undefined,
    });

    return NextResponse.json(expenses);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch expenses" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { category, amount, date } = body;

    if (!category || amount == null || !date) {
      return NextResponse.json(
        { error: "Missing required fields: category, amount, date" },
        { status: 400 }
      );
    }

    const expense = await createExpense({
      ...body,
      date: new Date(date),
    });
    return NextResponse.json(expense, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create expense" },
      { status: 500 }
    );
  }
}
