"use client";

import { BundleProvider } from "./BundleProvider";
import { ReviewPanel } from "./ReviewPanel";
import { StepAccordion } from "./StepAccordion";
import type { Catalog } from "@/lib/bundle/types";

export function BundleBuilder({ catalog }: { catalog: Catalog }) {
  return (
    <BundleProvider catalog={catalog}>
      <main className="mx-auto w-full max-w-[1440px] px-[16px] py-[24px] md:px-[24px] xl:px-[48px] xl:py-[49px]">
        <h1 className="pb-[24px] text-[28px] leading-none font-semibold text-title xl:hidden">
          {catalog.copy.mobileHeading}
        </h1>
        <div className="flex flex-col gap-[29px] xl:grid xl:grid-cols-[minmax(0,768px)_399px] xl:items-start xl:justify-center">
          <div className="flex flex-col gap-[13px]">
            {catalog.steps.map((step, index) => (
              <StepAccordion
                key={step.id}
                step={step}
                index={index}
                total={catalog.steps.length}
                nextStepId={catalog.steps[index + 1]?.id}
              />
            ))}
          </div>

          <ReviewPanel className="xl:sticky xl:top-[49px]" />
        </div>
      </main>
    </BundleProvider>
  );
}
