"use client";

import Image from "next/image";
import { useBundle } from "./BundleProvider";
import { PriceTag } from "./PriceTag";
import { QtyStepper } from "./QtyStepper";
import type { LineItem } from "@/lib/bundle/pricing";
import { DEFAULT_VARIANT } from "@/lib/bundle/types";

interface ReviewLineProps {
  line: LineItem;
  showVariantLabel?: boolean;
}

export function ReviewLine({ line, showVariantLabel = false }: ReviewLineProps) {
  const { dispatch } = useBundle();
  const { product, variant, qty } = line;

  const name = showVariantLabel && variant ? `${product.title} (${variant.label})` : product.title;
  const accessibleName = variant ? `${product.title} (${variant.label})` : product.title;

  if (product.category === "Plan") {
    return (
      <div className="flex items-start justify-between gap-[16px]">
        <div className="flex items-center gap-[3px]">
          <Image
            src={product.image}
            alt=""
            width={20}
            height={24}
            unoptimized
            className="h-[23.704px] w-[20px] shrink-0"
          />
          <p className="text-[16px] leading-none font-bold tracking-[-0.032px] whitespace-nowrap text-black">
            {product.titleHighlight ? (
              <>
                {product.title.replace(product.titleHighlight, "")}
                <span className="text-wyze-purple">{product.titleHighlight}</span>
              </>
            ) : (
              product.title
            )}
          </p>
        </div>
        <PriceTag
          variant="review"
          price={line.price}
          compareAtPrice={line.compareAtPrice}
          suffix={product.priceSuffix}
          freeLabel={product.freeLabel}
        />
      </div>
    );
  }

  return (
    <div className="flex items-center gap-[16px]">
      <div className="flex min-w-0 flex-1 items-center gap-[12px]">
        <div className="relative size-[41px] shrink-0 overflow-hidden rounded-[5px] bg-white">
          <Image
            src={product.image}
            alt=""
            fill
            sizes="41px"
            unoptimized={product.image.endsWith(".svg")}
            className="object-contain p-[3px]"
          />
        </div>

        <p className="min-w-0 flex-1 text-[14px] leading-[16px] font-medium tracking-[0.07px] text-ink">
          {name}
        </p>

        <QtyStepper
          variant="review"
          qty={qty}
          locked={product.required}
          label={accessibleName}
          onChange={(next) =>
            dispatch({
              type: "setQty",
              productId: product.id,
              variantId: variant?.id ?? DEFAULT_VARIANT,
              qty: next,
            })
          }
        />
      </div>

      <PriceTag
        variant="review"
        price={line.price}
        compareAtPrice={line.compareAtPrice}
        suffix={product.priceSuffix}
        freeLabel={product.freeLabel}
      />
    </div>
  );
}
