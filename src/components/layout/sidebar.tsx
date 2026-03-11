"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Overview", icon: "📊" },
  { href: "/dashboard/products", label: "Products", icon: "📦" },
  { href: "/dashboard/inventory", label: "Inventory", icon: "🏭" },
  { href: "/dashboard/sales", label: "Sales", icon: "💰" },
  { href: "/dashboard/expenses", label: "Expenses", icon: "💸" },
  { href: "/dashboard/profit", label: "Profit", icon: "📈" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-64 flex-col bg-amazon-dark text-white">
      <div className="border-b border-amazon-light p-4">
        <Link href="/" className="text-xl font-bold">
          <span className="text-amazon-orange">AMZ</span> Manager
        </Link>
      </div>
      <nav className="flex-1 space-y-1 p-4">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition",
              pathname === item.href
                ? "bg-amazon-light text-amazon-orange"
                : "text-gray-300 hover:bg-amazon-light hover:text-white"
            )}
          >
            <span>{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="border-t border-amazon-light p-4 text-xs text-gray-500">
        Amazon Store Manager v0.1.0
      </div>
    </aside>
  );
}
