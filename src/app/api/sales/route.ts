import { NextRequest, NextResponse } from "next/server";
import { getAllSales, createSale } from "@/services/sales.service";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const productId = searchParams.get("productId");
    const status = searchParams.get("status");
    const from = searchParams.get("from");
    const to = searchParams.get("to");

    const sales = await getAllSales({
      productId: productId ? parseInt(productId) : undefined,
      status: status ?? undefined,
      from: from ? new Date(from) : undefined,
      to: to ? new Date(to) : undefined,
    });

    return NextResponse.json(sales);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch sales" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { productId, orderId, quantity, salePrice, cogs, amazonFees } = body;

    if (
      !productId ||
      !orderId ||
      quantity == null ||
      salePrice == null ||
      cogs == null ||
      amazonFees == null
    ) {
      return NextResponse.json(
        {
          error:
            "Missing required fields: productId, orderId, quantity, salePrice, cogs, amazonFees",
        },
        { status: 400 }
      );
    }

    const sale = await createSale(body);
    return NextResponse.json(sale, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create sale" },
      { status: 500 }
    );
  }
}
