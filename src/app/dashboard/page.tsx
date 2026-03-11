import { Header } from "@/components/layout/header";
import { Card } from "@/components/ui/card";

export default function DashboardPage() {
  return (
    <>
      <Header title="Dashboard Overview" />
      <div className="p-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card title="Total Revenue" value="$0.00" subtitle="All time" />
          <Card title="Net Profit" value="$0.00" subtitle="All time" />
          <Card title="Units Sold" value="0" subtitle="All time" />
          <Card title="Active Products" value="0" subtitle="In catalog" />
        </div>

        <div className="mt-8 rounded-xl border bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-amazon-dark">
            Getting Started
          </h2>
          <p className="mt-2 text-gray-600">
            Welcome to Amazon Store Manager. Start by adding products and
            recording your first sales to see analytics here.
          </p>
          <ul className="mt-4 list-inside list-disc space-y-2 text-sm text-gray-500">
            <li>Add product categories and products via the Products page</li>
            <li>Record inventory movements when you restock</li>
            <li>Log each sale with Amazon fees for accurate profit tracking</li>
            <li>Track expenses to understand your true margins</li>
          </ul>
        </div>
      </div>
    </>
  );
}
