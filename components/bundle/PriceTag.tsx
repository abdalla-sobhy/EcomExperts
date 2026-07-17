import { formatMoney } from "@/lib/bundle/pricing";

interface PriceTagProps {
  price: number;
  compareAtPrice?: number;
  suffix?: string;
  freeLabel?: string;
  variant: "card" | "review";
}

export function PriceTag({ price, compareAtPrice, suffix = "", freeLabel, variant }: PriceTagProps) {
  const isCard = variant === "card";
  const current = freeLabel ?? formatMoney(price, suffix);

  return (
    <div
      className={
        isCard
          ? "flex flex-col items-end gap-[3px] text-right text-[16px] tracking-[0.6px]"
          : "flex flex-col items-end justify-center text-right text-[14px] tracking-[0.07px] whitespace-nowrap"
      }
    >
      {compareAtPrice !== undefined && (
        <s
          className={
            isCard
              ? "leading-none text-strike no-underline line-through"
              : "text-[14px] leading-[16px] font-medium text-shade-600 line-through"
          }
        >
          {formatMoney(compareAtPrice, suffix)}
        </s>
      )}
      <span
        className={
          isCard
            ? "leading-none text-price"
            : "text-[14px] leading-[16px] font-semibold text-wyze-purple"
        }
      >
        {current}
      </span>
    </div>
  );
}
