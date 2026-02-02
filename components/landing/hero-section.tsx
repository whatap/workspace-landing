"use client";

import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

export function HeroSection() {
  return (
    <section className="pt-28 pb-16 px-4">
      <div className="max-w-[1092px] mx-auto flex flex-col items-center gap-7">
        {/* Heading */}
        <div className="text-center max-w-[765px]">
          <h1 className="text-4xl md:text-[56px] font-bold leading-tight text-[#222]">
            Unified Operations Console for Your Entire Infrastructure
          </h1>
        </div>

        {/* Paragraph */}
        <p className="text-center text-lg md:text-xl text-[#757575] max-w-[585px] leading-7">
          Monitor and manage your infrastructure by workspace, not by scattered projects. From installation to insights, everything in one integrated flow.
        </p>

        {/* Buttons */}
        <div className="flex gap-3.5">
          <Button className="bg-[#296cf2] hover:bg-[#1e5ad9] text-white text-xs h-9 px-5 rounded">
            Start Free Trial
          </Button>
          <Button variant="outline" className="border-[#adadad] text-[#222] text-xs h-9 px-3.5 rounded flex items-center gap-2">
            <Play className="w-3.5 h-3.5" />
            Watch Demo
          </Button>
        </div>

        {/* Video Placeholder */}
        <div className="w-full max-w-[896px] aspect-video bg-[#adadad] rounded-lg shadow-sm flex items-center justify-center">
          <div className="flex flex-col items-center gap-3.5">
            <Play className="w-14 h-14 text-[#757575] opacity-50" />
            <p className="text-base text-[#757575]">Hero Video or Image Area</p>
          </div>
        </div>
      </div>
    </section>
  );
}
