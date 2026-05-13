import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export type NativeFaqItem = {
  question: string;
  answer: string;
};

type NativeFaqListProps = {
  items: NativeFaqItem[];
  /** Transform displayed answer (e.g. localized FAQ enrichment); falls back to `item.answer`. */
  getAnswer?: (item: NativeFaqItem, index: number) => string;
  className?: string;
};

/**
 * Native `<details>` FAQ list — same card look as Radix accordion without
 * client-only mount/hydration behavior that can break TanStack Start + React 19.
 */
export function NativeFaqList({ items, getAnswer, className }: NativeFaqListProps) {
  return (
    <div className={cn("mt-10 rounded-xl border border-border bg-card px-4 sm:px-6", className)}>
      {items.map((item, i) => {
        const answerText = getAnswer ? getAnswer(item, i) : item.answer;
        return (
          <details
            key={`${i}-${item.question}`}
            className="border-b border-border last:border-b-0 [&[open]_summary_svg]:rotate-180"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-2 py-4 text-left font-display text-base font-bold uppercase tracking-tight text-foreground [&::-webkit-details-marker]:hidden">
              <span className="min-w-0 flex-1">{item.question}</span>
              <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" />
            </summary>
            <div className="pb-4 pt-0 text-sm leading-relaxed text-foreground/80 md:text-base">
              {answerText}
            </div>
          </details>
        );
      })}
    </div>
  );
}
