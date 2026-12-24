import React from "react";

/** Renders **bold** and [text](https://...) inside a line of article text. */
function inline(text: string): React.ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (link) {
      return (
        <a key={i} href={link[2]} className="text-primary-dark underline underline-offset-2">
          {link[1]}
        </a>
      );
    }
    return part;
  });
}

const ITEM = /^(\*|\d+\.)\s+/;

/** The small markdown subset used in src/data/blog.ts: headings, lists, bold, links. */
export default function ArticleBody({ content }: { content: string }) {
  return (
    <div className="text-sm md:text-base text-slate-700 leading-relaxed space-y-6 max-w-none">
      {content.split("\n\n").map((block, idx) => {
        if (block.startsWith("### ")) {
          return (
            <h2 key={idx} className="text-lg md:text-xl font-bold text-slate-950 mt-8 mb-4 font-poppins">
              {inline(block.slice(4))}
            </h2>
          );
        }

        const lines = block.split("\n").filter((line) => line.trim().length > 0);
        const first = lines.findIndex((line) => ITEM.test(line));
        if (first === -1) return <p key={idx}>{inline(block)}</p>;

        const intro = lines.slice(0, first).join(" ");
        const items = lines.slice(first).map((line) => (
          <li key={line}>{inline(line.replace(ITEM, ""))}</li>
        ));
        const number = lines[first].match(/^(\d+)\./);

        return (
          <div key={idx} className="space-y-3">
            {intro && <p className="font-semibold text-slate-950">{inline(intro)}</p>}
            {number ? (
              <ol start={Number(number[1])} className="list-decimal pl-5 space-y-2">{items}</ol>
            ) : (
              <ul className="list-disc pl-5 space-y-2">{items}</ul>
            )}
          </div>
        );
      })}
    </div>
  );
}
