import { db } from "@/lib/db";
import { slugify } from "@/lib/utils";

export async function getAllCategories() {
  return db.category.findMany({
    include: { children: true, _count: { select: { products: true } } },
    orderBy: { name: "asc" },
  });
}

export async function getCategoryTree() {
  const roots = await db.category.findMany({
    where: { parentId: null },
    include: {
      children: {
        include: { children: true },
      },
    },
    orderBy: { name: "asc" },
  });
  return roots;
}

export async function getCategoryById(id: number) {
  return db.category.findUnique({
    where: { id },
    include: { children: true, parent: true, products: true },
  });
}

export async function createCategory(data: {
  name: string;
  description?: string;
  parentId?: number;
}) {
  return db.category.create({
    data: {
      name: data.name,
      slug: slugify(data.name),
      description: data.description,
      parentId: data.parentId,
    },
  });
}

export async function updateCategory(
  id: number,
  data: { name?: string; description?: string; parentId?: number | null }
) {
  const updateData: Record<string, unknown> = { ...data };
  if (data.name) {
    updateData.slug = slugify(data.name);
  }
  return db.category.update({ where: { id }, data: updateData });
}

export async function deleteCategory(id: number) {
  return db.category.delete({ where: { id } });
}
