import { NextRequest, NextResponse } from "next/server";
import { getAllProducts, createProduct } from "@/services/product.service";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const categoryId = searchParams.get("categoryId");
    const search = searchParams.get("search");
    const isActive = searchParams.get("isActive");

    const products = await getAllProducts({
      categoryId: categoryId ? parseInt(categoryId) : undefined,
      search: search ?? undefined,
      isActive: isActive !== null ? isActive === "true" : undefined,
    });

    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { sku, asin, title, basePrice, salePrice, categoryId } = body;

    if (!sku || !asin || !title || basePrice == null || salePrice == null || !categoryId) {
      return NextResponse.json(
        { error: "Missing required fields: sku, asin, title, basePrice, salePrice, categoryId" },
        { status: 400 }
      );
    }

    const product = await createProduct(body);
    return NextResponse.json(product, { status: 201 });
  } catch (error: any) {
    if (error?.code === "P2002") {
      return NextResponse.json(
        { error: "Product with this SKU or ASIN already exists" },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 }
    );
  }
}
