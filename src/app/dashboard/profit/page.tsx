import { Header } from "@/components/layout/header";

export default function ProfitPage() {
  return (
    <>
      <Header title="Profit Analysis" />
      <div className="p-6">
        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold">Profit Breakdown</h2>
          <p className="mt-4 text-sm text-gray-500">
            Detailed profit analysis including COGS, Amazon fees, shipping, and
            net margins per product and overall.
          </p>
        </div>
      </div>
    </>
  );
}
