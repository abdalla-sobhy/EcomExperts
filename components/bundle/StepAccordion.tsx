"use client";

import Image from "next/image";
import { useBundle } from "./BundleProvider";
import { ProductCard } from "./ProductCard";
import { countSelectedInStep, findProduct } from "@/lib/bundle/pricing";
import type { Step } from "@/lib/bundle/types";

interface StepAccordionProps {
  step: Step;
  index: number;
  total: number;
  nextStepId?: string;
}

export function StepAccordion({ step, index, total, nextStepId }: StepAccordionProps) {
  const { catalog, state, dispatch } = useBundle();
  const isOpen = state.openStepId === step.id;
  const selectedCount = countSelectedInStep(step.productIds, state.selections);

  const products = step.productIds
    .map((id) => findProduct(catalog, id))
    .filter((product) => product !== undefined);

  const gridProducts = products.filter((product) => !product.featured);
  const featuredProducts = products.filter((product) => product.featured);

  const panelId = `step-panel-${step.id}`;
  const eyebrow = `Step ${index + 1} of ${total}`;

  return (
    <section
      className={`flex flex-col gap-[5px] ${isOpen ? "rounded-[8px] bg-panel pt-[15px]" : ""}`}
    >
      <p
        className={`px-[15px] tracking-[1.6px] uppercase text-eyebrow leading-none ${
          isOpen ? "text-[12px]" : "text-[10px]"
        } font-medium`}
      >
        {eyebrow}
      </p>

      <div className={isOpen ? "px-[15px] pt-[20px] pb-[20px]" : ""}>
        <h2>
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls={panelId}
            onClick={() => dispatch({ type: "toggleStep", stepId: step.id })}
            className={`flex w-full cursor-pointer items-center gap-[3px] text-left ${
              isOpen ? "" : "border-y-[0.5px] border-title px-[15px] py-[20px]"
            }`}
          >
            <span className="flex min-w-0 flex-1 items-center gap-[8px]">
              <Image
                src={step.icon}
                alt=""
                width={26}
                height={26}
                unoptimized
                className="size-[26px] shrink-0"
              />
              <span className="min-w-0 flex-1 text-[18px] leading-none font-semibold text-ink sm:text-[22px]">
                {step.title}
              </span>
            </span>

            <span className="flex shrink-0 items-center gap-[4px]">
              {isOpen && selectedCount > 0 && (
                <span className="text-[14px] leading-[16px] font-medium text-wyze-purple">
                  {selectedCount} selected
                </span>
              )}
              <Image
                src={isOpen ? "/images/icon-carrot-up.svg" : "/images/icon-carrot-down.svg"}
                alt=""
                width={12}
                height={12}
                unoptimized
                className="size-[12px]"
              />
            </span>
          </button>
        </h2>

        {isOpen && (
          <div id={panelId} className="flex flex-col gap-[15px] pt-[15px]">
            <div className="grid gap-[15px] md:grid-cols-2">
              {gridProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {featuredProducts.map((product) => (
              <div key={product.id} className="md:mx-auto md:w-[360px]">
                <ProductCard product={product} />
              </div>
            ))}

            {step.nextLabel && nextStepId && (
              <button
                type="button"
                onClick={() => dispatch({ type: "openStep", stepId: nextStepId })}
                className="mx-auto cursor-pointer rounded-[7px] border border-wyze-purple px-[24px] py-[5px] text-[18px] leading-[24px] font-semibold text-wyze-purple transition-colors hover:bg-wyze-purple hover:text-white"
              >
                {step.nextLabel}
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
