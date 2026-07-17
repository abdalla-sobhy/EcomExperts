"use client";

import Image from "next/image";
import { useBundle } from "./BundleProvider";
import { PriceTag } from "./PriceTag";
import { ReviewLine } from "./ReviewLine";
import {
  formatMoney,
  formatTemplate,
  getLineItems,
  getTotals,
  groupByCategory,
} from "@/lib/bundle/pricing";

export function ReviewPanel({ className = "" }: { className?: string }) {
  const { catalog, state, save, savedAt } = useBundle();
  const { copy, shipping, guarantee } = catalog;

  const lines = getLineItems(catalog, state.selections);
  const groups = groupByCategory(catalog, lines);
  const totals = getTotals(catalog, lines);

  const linesPerProduct = lines.reduce<Record<string, number>>((counts, line) => {
    counts[line.product.id] = (counts[line.product.id] ?? 0) + 1;
    return counts;
  }, {});

  return (
    <aside className={`flex flex-col gap-[5px] rounded-[10px] bg-panel pt-[15px] ${className}`}>
      <p className="px-[15px] text-[12px] leading-none font-medium tracking-[1.6px] uppercase text-eyebrow">
        {copy.eyebrow}
      </p>

      <div className="flex flex-col gap-[10px] overflow-hidden px-[20px] pt-[20px] pb-[31px]">
        <header className="flex flex-col gap-[5px] tracking-[0.6px]">
          <h2 className="text-[22px] leading-none font-semibold text-title">{copy.title}</h2>
          <p className="text-[14px] leading-[1.3] font-medium text-body">{copy.subtitle}</p>
        </header>

        <div className="flex flex-col gap-[10px]">
          {groups.map((group) => (
            <section
              key={group.category}
              className="flex flex-col gap-[8px] border-t border-shade-400 pt-[15px]"
            >
              <h3 className="text-[12px] leading-[16px] tracking-[0.36px] uppercase text-shade-500">
                {group.category}
              </h3>
              <div className="flex flex-col gap-[12px]">
                {group.lines.map((line) => (
                  <ReviewLine
                    key={line.key}
                    line={line}
                    showVariantLabel={(linesPerProduct[line.product.id] ?? 0) > 1}
                  />
                ))}
              </div>
            </section>
          ))}

          <section className="flex items-center gap-[16px] border-t border-shade-400 pt-[15px]">
            <div className="flex min-w-0 flex-1 items-center gap-[12px]">
              <div className="relative size-[41px] shrink-0 overflow-hidden rounded-[5px] bg-white">
                <Image
                  src={shipping.image}
                  alt=""
                  width={29}
                  height={29}
                  unoptimized
                  className="absolute top-[5.9px] left-[6px] size-[29px]"
                />
              </div>
              <p className="min-w-0 flex-1 text-[14px] leading-[16px] font-medium tracking-[0.07px] text-ink">
                {shipping.title}
              </p>
            </div>
            <PriceTag
              variant="review"
              price={shipping.price}
              compareAtPrice={shipping.compareAtPrice}
              freeLabel={shipping.freeLabel}
            />
          </section>
        </div>

        <div className="flex flex-col gap-[8px]">
          <div className="flex flex-col gap-[4px]">
            <div className="flex items-center justify-between gap-[8px]">
              <Image
                src={guarantee.badge}
                alt="Wyze satisfaction guarantee"
                width={78}
                height={78}
                className="size-[78px] shrink-0"
              />
              <div className="flex flex-col items-end justify-center gap-[8px]">
                <p className="rounded-[3px] bg-wyze-purple px-[8px] py-[5px] text-[12px] leading-normal font-medium tracking-[-0.6px] whitespace-nowrap text-white">
                  {formatTemplate(copy.financing, formatMoney(totals.financingMonthly))}
                </p>
                <p className="flex items-baseline gap-[8px] whitespace-nowrap">
                  <s className="text-[18px] leading-[20px] font-medium tracking-[0.045px] text-shade-600 line-through">
                    {formatMoney(totals.compareAtTotal)}
                  </s>
                  <span className="text-[24px] leading-[32px] font-bold tracking-[-0.03px] text-wyze-purple">
                    {formatMoney(totals.total)}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-[4px] pt-[10px]">
              {totals.savings > 0 && (
                <p className="text-center text-[12px] leading-none font-semibold tracking-[-0.056px] text-success">
                  {formatTemplate(copy.savings, formatMoney(totals.savings))}
                </p>
              )}
              <button
                type="button"
                onClick={() => window.alert("This is a prototype, checkout isn't wired up.")}
                className="w-full cursor-pointer rounded-[4px] bg-wyze-purple px-[16px] py-[13px] text-[17px] leading-normal font-bold text-white transition-opacity hover:opacity-90"
              >
                {copy.checkout}
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={save}
            className="w-full cursor-pointer text-center text-[14px] leading-[1.2] tracking-[-0.016px] text-eyebrow italic underline decoration-solid"
          >
            {savedAt ? "System saved, it'll be here when you return" : copy.save}
          </button>
        </div>
      </div>
    </aside>
  );
}
