export function Header({ title }: { title: string }) {
  return (
    <header className="border-b bg-white px-6 py-4">
      <h1 className="text-2xl font-bold text-amazon-dark">{title}</h1>
    </header>
  );
}
