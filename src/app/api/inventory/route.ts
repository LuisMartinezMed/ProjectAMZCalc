import { NextRequest, NextResponse } from "next/server";
import {
  getInventorySummary,
  createMovement,
} from "@/services/inventory.service";

export async function GET() {
  try {
    const summary = await getInventorySummary();
    return NextResponse.json(summary);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch inventory" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { productId, type, quantity, unitCost } = body;

    if (!productId || !type || quantity == null || unitCost == null) {
      return NextResponse.json(
        { error: "Missing required fields: productId, type, quantity, unitCost" },
        { status: 400 }
      );
    }

    const movement = await createMovement(body);
    return NextResponse.json(movement, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create inventory movement" },
      { status: 500 }
    );
  }
}
