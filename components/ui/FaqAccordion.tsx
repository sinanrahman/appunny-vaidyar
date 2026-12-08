"use client";

import { useId, useRef, useState } from "react";
import { Plus } from "lucide-react";
import type { FaqItem } from "@/lib/faq";
import { cn } from "@/lib/utils";

interface FaqAccordionProps {
  items: readonly FaqItem[];
  allowMultiple?: boolean;
  defaultOpenId?: string | null;
}

export default function FaqAccordion({
  items,
  allowMultiple = false,
  defaultOpenId = null,
}: FaqAccordionProps) {
  const baseId = useId();
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [openIds, setOpenIds] = useState<string[]>(() =>
    defaultOpenId ? [defaultOpenId] : []
  );

  const toggleItem = (id: string) => {
    setOpenIds((prev) => {
      const isOpen = prev.includes(id);
      if (allowMultiple) {
        return isOpen ? prev.filter((item) => item !== id) : [...prev, id];
      }
      return isOpen ? [] : [id];
    });
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    const count = items.length;
    if (count === 0) return;

    let nextIndex: number | null = null;
    if (event.key === "ArrowDown") {
      nextIndex = (index + 1) % count;
    } else if (event.key === "ArrowUp") {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      triggerRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = openIds.includes(item.id);
        const triggerId = `${baseId}-trigger-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;

        return (
          <div
            key={item.id}
            className={cn(
              "rounded-2xl bg-white border transition-all duration-200",
              isOpen
                ? "border-[#056839]/30 shadow-[0_8px_24px_rgba(5,104,57,0.06)]"
                : "border-[#056839]/12 shadow-[0_2px_10px_rgba(5,104,57,0.03)] hover:border-[#056839]/25 hover:shadow-[0_6px_18px_rgba(5,104,57,0.05)]"
            )}
          >
            <h3 className="m-0">
              <button
                ref={(el) => {
                  triggerRefs.current[index] = el;
                }}
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#056839] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F3E8]"
              >
                <span className="font-primary text-[1rem] sm:text-[1.08rem] leading-[1.35] font-medium text-[#056839]">
                  {item.question}
                </span>

                <span
                  aria-hidden="true"
                  className={cn(
                    "w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 motion-reduce:transition-none",
                    isOpen
                      ? "bg-[#056839] border-[#056839] text-white rotate-45"
                      : "bg-[#F5F3E8] border-[#8F692D]/30 text-[#8F692D]"
                  )}
                >
                  <Plus className="w-4 h-4" />
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none",
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              )}
            >
              <div className="overflow-hidden">
                <div className="px-5 sm:px-6 pb-5 pt-0.5">
                  <div className="pt-3 border-t border-[#8F692D]/15">
                    <p className="font-secondary text-[0.9375rem] leading-[1.65] text-[#24362B]/85 text-pretty">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
