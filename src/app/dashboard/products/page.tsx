import { Header } from "@/components/layout/header";

export default function ProductsPage() {
  return (
    <>
      <Header title="Products" />
      <div className="p-6">
        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Product Catalog</h2>
            <button className="rounded-lg bg-amazon-orange px-4 py-2 text-sm font-semibold text-amazon-dark transition hover:bg-yellow-500">
              + Add Product
            </button>
          </div>
          <p className="mt-4 text-sm text-gray-500">
            Product listing will be displayed here. Connect to the database and
            run the seed script to see initial data.
          </p>
        </div>
      </div>
    </>
  );
}
