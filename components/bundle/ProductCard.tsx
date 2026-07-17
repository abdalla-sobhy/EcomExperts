"use client";

import Image from "next/image";
import { useBundle } from "./BundleProvider";
import { PriceTag } from "./PriceTag";
import { QtyStepper } from "./QtyStepper";
import { VariantChips } from "./VariantChips";
import { getProductQty } from "@/lib/bundle/pricing";
import { DEFAULT_VARIANT, selectionKey, type Product } from "@/lib/bundle/types";

export function ProductCard({ product }: { product: Product }) {
  const { state, dispatch, activeVariantOf } = useBundle();

  const activeVariantId = product.variants?.length ? activeVariantOf(product.id) : DEFAULT_VARIANT;
  const activeVariant = product.variants?.find((v) => v.id === activeVariantId);

  const qty = state.selections[selectionKey(product.id, activeVariantId)] ?? 0;
  const isSelected = getProductQty(product.id, state.selections) > 0;

  return (
    <div
      data-selected={isSelected}
      className={`flex h-full items-center gap-[13px] overflow-hidden rounded-[10px] border-2 bg-white p-[11px] transition-colors ${
        isSelected ? "border-wyze-purple-border" : "border-transparent"
      }`}
    >
      <div className="relative h-[137px] w-[101px] shrink-0 overflow-hidden rounded-[5px]">
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="101px"
          unoptimized={product.image.endsWith(".svg")}
          className={product.imageFit === "contain" ? "object-contain p-[18px]" : "object-contain"}
        />
        {product.badge && (
          <span className="absolute top-0 left-0 rounded-[10px] bg-wyze-purple px-[6px] py-[2px] text-[12px] leading-normal font-semibold text-white">
            {product.badge}
          </span>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-[10px]">
        <div className="flex flex-col gap-[8px] tracking-[0.6px]">
          <h3 className="text-[16px] leading-none font-semibold text-title">
            {product.titleHighlight ? (
              <>
                {product.title.replace(product.titleHighlight, "")}
                <span className="text-wyze-purple">{product.titleHighlight}</span>
              </>
            ) : (
              product.title
            )}
          </h3>
          {product.description && (
            <p className="text-[12px] leading-[1.3] text-body">
              {product.description}{" "}
              {product.learnMoreUrl && (
                <a
                  href={product.learnMoreUrl}
                  className="text-link underline decoration-solid underline-offset-[from-font]"
                >
                  Learn More
                </a>
              )}
            </p>
          )}
        </div>

        {product.variants && product.variants.length > 0 && (
          <VariantChips
            variants={product.variants}
            activeId={activeVariantId}
            productTitle={product.title}
            onSelect={(variantId) =>
              dispatch({ type: "selectVariant", productId: product.id, variantId })
            }
          />
        )}

        <div className="flex items-end justify-between gap-[10px]">
          <QtyStepper
            variant="card"
            qty={qty}
            locked={product.required}
            label={activeVariant ? `${product.title} (${activeVariant.label})` : product.title}
            onChange={(next) =>
              dispatch({
                type: "setQty",
                productId: product.id,
                variantId: activeVariantId,
                qty: next,
              })
            }
          />
          <PriceTag
            variant="card"
            price={product.price}
            compareAtPrice={product.compareAtPrice}
            suffix={product.priceSuffix}
            freeLabel={product.freeLabel}
          />
        </div>
      </div>
    </div>
  );
}
