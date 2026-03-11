import { db } from "@/lib/db";
import type { CreateProductInput } from "@/types";

export async function getAllProducts(filters?: {
  categoryId?: number;
  isActive?: boolean;
  search?: string;
}) {
  return db.product.findMany({
    where: {
      ...(filters?.categoryId && { categoryId: filters.categoryId }),
      ...(filters?.isActive !== undefined && { isActive: filters.isActive }),
      ...(filters?.search && {
        OR: [
          { title: { contains: filters.search, mode: "insensitive" as const } },
          { sku: { contains: filters.search, mode: "insensitive" as const } },
          { asin: { contains: filters.search, mode: "insensitive" as const } },
        ],
      }),
    },
    include: { category: true },
    orderBy: { title: "asc" },
  });
}

export async function getProductById(id: number) {
  return db.product.findUnique({
    where: { id },
    include: {
      category: true,
      inventoryMovements: { orderBy: { createdAt: "desc" }, take: 50 },
      sales: { orderBy: { soldAt: "desc" }, take: 50 },
      expenses: { orderBy: { date: "desc" }, take: 50 },
    },
  });
}

export async function getProductBySku(sku: string) {
  return db.product.findUnique({ where: { sku }, include: { category: true } });
}

export async function getProductByAsin(asin: string) {
  return db.product.findUnique({ where: { asin }, include: { category: true } });
}

export async function createProduct(data: CreateProductInput) {
  return db.product.create({
    data: {
      sku: data.sku,
      asin: data.asin,
      title: data.title,
      description: data.description,
      basePrice: data.basePrice,
      salePrice: data.salePrice,
      categoryId: data.categoryId,
      attributes: data.attributes ?? undefined,
      imageUrl: data.imageUrl,
    },
    include: { category: true },
  });
}

export async function updateProduct(
  id: number,
  data: Partial<CreateProductInput>
) {
  return db.product.update({
    where: { id },
    data,
    include: { category: true },
  });
}

export async function deactivateProduct(id: number) {
  return db.product.update({ where: { id }, data: { isActive: false } });
}
