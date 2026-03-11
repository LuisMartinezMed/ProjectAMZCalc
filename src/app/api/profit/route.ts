import { NextRequest, NextResponse } from "next/server";
import { getProfitSummary } from "@/services/profit.service";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const productId = searchParams.get("productId");
    const from = searchParams.get("from");
    const to = searchParams.get("to");

    const summary = await getProfitSummary({
      productId: productId ? parseInt(productId) : undefined,
      from: from ? new Date(from) : undefined,
      to: to ? new Date(to) : undefined,
    });

    return NextResponse.json(summary);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to calculate profit summary" },
      { status: 500 }
    );
  }
}
