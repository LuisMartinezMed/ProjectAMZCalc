import { cn } from "@/lib/utils";

interface CardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  className?: string;
}

export function Card({ title, value, subtitle, className }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border bg-white p-6 shadow-sm",
        className
      )}
    >
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <p className="mt-2 text-3xl font-bold text-amazon-dark">{value}</p>
      {subtitle && (
        <p className="mt-1 text-sm text-gray-400">{subtitle}</p>
      )}
    </div>
  );
}
