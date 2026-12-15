import { Plus } from "lucide-react";
import type { Faq } from "@/content/types";

// Native <details> – accessible and works without JavaScript.
export function FaqList({ items, defaultOpen = 0 }: { items: Faq[]; defaultOpen?: number }) {
  return (
    <div className="divide-y divide-navy-900/10 border-y border-navy-900/10">
      {items.map((item, i) => (
        <details key={item.q} className="group" open={i === defaultOpen}>
          <summary className="group/q flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-left [&::-webkit-details-marker]:hidden">
            <h3 className="font-sans text-[1.06rem] font-semibold leading-snug !text-navy-900">{item.q}</h3>
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-navy-900/15 text-navy-800 transition group-hover/q:border-brass-400 group-hover/q:text-brass-600 group-open:rotate-45 group-open:border-brass-400 group-open:bg-brass-400 group-open:text-navy-950">
              <Plus className="h-4 w-4" aria-hidden="true" />
            </span>
          </summary>
          {/* One sentence per line: a sentence ends at . ! or ? followed by a capital letter. */}
          <p className="max-w-3xl whitespace-pre-line pb-6 leading-relaxed sm:pr-12 text-ink-soft">
            {item.a.split(/(?<=[.!?])\s+(?=\p{Lu})/u).join("\n")}
          </p>
        </details>
      ))}
    </div>
  );
}
