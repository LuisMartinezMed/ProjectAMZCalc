import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-amazon-dark text-white">
      <h1 className="mb-2 text-5xl font-bold">
        <span className="text-amazon-orange">Amazon</span> Store Manager
      </h1>
      <p className="mb-8 text-lg text-gray-400">
        Profit tracking, inventory control &amp; sales analytics
      </p>
      <Link
        href="/dashboard"
        className="rounded-lg bg-amazon-orange px-8 py-3 text-lg font-semibold text-amazon-dark transition hover:bg-yellow-500"
      >
        Open Dashboard
      </Link>
    </div>
  );
}
