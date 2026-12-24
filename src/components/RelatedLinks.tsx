import Link from "next/link";

interface RelatedLinksProps {
  title: string;
  links: { href: string; title: string; desc: string }[];
}

export default function RelatedLinks({ title, links }: RelatedLinksProps) {
  if (links.length === 0) return null;

  return (
    <section className="space-y-5 font-sans text-left">
      <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-poppins">{title}</h2>
      <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="group block h-full p-5 rounded-2xl border border-slate-100 bg-slate-50/50 hover:border-primary/30 hover:shadow-md transition-all"
            >
              <span className="block text-sm font-bold text-slate-900 group-hover:text-primary transition-colors">
                {link.title}
              </span>
              <span className="block text-xs text-slate-500 leading-relaxed mt-2">{link.desc}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
