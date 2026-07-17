"use client";

import Image from "next/image";
import type { Variant } from "@/lib/bundle/types";

interface VariantChipsProps {
  variants: Variant[];
  activeId: string;
  onSelect: (variantId: string) => void;
  productTitle: string;
}

export function VariantChips({ variants, activeId, onSelect, productTitle }: VariantChipsProps) {
  return (
    <div className="flex flex-wrap items-end gap-[6px]" role="group" aria-label={`${productTitle} colour`}>
      {variants.map((variant) => {
        const isActive = variant.id === activeId;

        return (
          <button
            key={variant.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelect(variant.id)}
            className={`flex h-[26px] items-center justify-center gap-[2px] rounded-[2px] border-[0.5px] px-[4px] py-px transition-colors ${
              isActive
                ? "border-success bg-chip-active-bg"
                : "border-chip-border bg-white hover:border-shade-500"
            }`}
          >
            <Image
              src={variant.swatch}
              alt=""
              width={22}
              height={22}
              className="size-[22px] shrink-0 rounded-[5px] object-contain"
            />
            <span className="text-[10px] leading-none font-medium tracking-[0.6px] whitespace-nowrap text-title">
              {variant.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
