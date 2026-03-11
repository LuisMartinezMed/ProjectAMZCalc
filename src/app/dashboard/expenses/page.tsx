import { Header } from "@/components/layout/header";

export default function ExpensesPage() {
  return (
    <>
      <Header title="Expenses" />
      <div className="p-6">
        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Expense Tracker</h2>
            <button className="rounded-lg bg-amazon-orange px-4 py-2 text-sm font-semibold text-amazon-dark transition hover:bg-yellow-500">
              + Add Expense
            </button>
          </div>
          <p className="mt-4 text-sm text-gray-500">
            Operational expenses broken down by category will appear here.
          </p>
        </div>
      </div>
    </>
  );
}
