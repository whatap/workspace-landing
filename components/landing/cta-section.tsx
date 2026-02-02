"use client";

import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="py-12 px-4 bg-[rgba(215,226,255,0.3)]">
      <div className="max-w-[1092px] mx-auto flex flex-col items-center gap-7">
        <h2 className="text-3xl md:text-[40px] font-bold text-[#222] leading-tight text-center">
          Start Today
        </h2>
        <div className="flex gap-3.5">
          <Button className="bg-[#296cf2] hover:bg-[#1e5ad9] text-white text-xs h-9 px-5 rounded">
            Get Started Free
          </Button>
          <Button variant="outline" className="border-[#adadad] text-[#222] text-xs h-9 px-5 rounded">
            Contact Sales
          </Button>
        </div>
      </div>
    </section>
  );
}
