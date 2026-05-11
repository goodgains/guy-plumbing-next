import Link from "next/link";

type BreadcrumbsProps = {
  items: { name: string; href: string }[];
};

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav className="border-b border-white/10 bg-[#020914] py-4 text-sm" aria-label="פירורי לחם">
      <ol className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 text-blue-200">
        <li>
          <Link href="/" className="font-bold text-white hover:text-red-300">
            בית
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.href} className="flex items-center gap-2">
            <span aria-hidden="true">/</span>
            <Link href={item.href} className="font-bold text-white hover:text-red-300">
              {item.name}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
