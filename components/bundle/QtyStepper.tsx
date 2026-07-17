"use client";

import Image from "next/image";

interface QtyStepperProps {
  qty: number;
  onChange: (qty: number) => void;
  variant: "card" | "review";
  locked?: boolean;
  label: string;
}

export function QtyStepper({ qty, onChange, variant, locked = false, label }: QtyStepperProps) {
  const isCard = variant === "card";
  const canDecrement = !locked && qty > 0;
  const canIncrement = !locked;

  const buttonBase =
    "flex size-[20px] shrink-0 items-center justify-center rounded-[4px] transition-colors";

  const decrementClass = locked
    ? "border border-shade-400 bg-disabled cursor-not-allowed"
    : isCard
      ? "border-2 border-shade-300 bg-white hover:bg-shade-200 disabled:cursor-not-allowed"
      : "bg-white hover:bg-shade-200 disabled:cursor-not-allowed";

  const incrementClass = locked
    ? "border border-shade-400 bg-disabled cursor-not-allowed"
    : isCard
      ? "bg-shade-200 hover:bg-shade-300"
      : "bg-white hover:bg-shade-200";

  return (
    <div
      className={
        isCard
          ? "flex w-[80px] items-center justify-center gap-[10px] rounded-[4px] py-[4px]"
          : "flex w-[72px] items-center justify-between rounded-[4px] py-[4px]"
      }
    >
      <button
        type="button"
        aria-label={`Remove one ${label}`}
        disabled={!canDecrement}
        onClick={() => onChange(qty - 1)}
        className={`${buttonBase} ${decrementClass}`}
      >
        <Image
          src={locked ? "/images/icon-minus-disabled.svg" : "/images/icon-minus.svg"}
          alt=""
          width={8}
          height={2}
          unoptimized
          className="h-[1.6px] w-[8px]"
        />
      </button>

      <span
        aria-live="polite"
        className={
          isCard
            ? "text-[16px] leading-[20px] font-medium text-ink tabular-nums"
            : "min-w-[8px] text-center text-[14px] leading-[16px] font-semibold text-ink tabular-nums"
        }
      >
        {qty}
      </span>

      <button
        type="button"
        aria-label={`Add one ${label}`}
        disabled={!canIncrement}
        onClick={() => onChange(qty + 1)}
        className={`${buttonBase} ${incrementClass}`}
      >
        <Image
          src={locked ? "/images/icon-add-disabled.svg" : "/images/icon-add.svg"}
          alt=""
          width={8}
          height={8}
          unoptimized
          className="size-[8px]"
        />
      </button>
    </div>
  );
}
