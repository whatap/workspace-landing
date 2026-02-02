"use client";

import { Building2, Download, List, Map, TrendingUp, History, Share2 } from "lucide-react";

const steps = [
  {
    icon: Building2,
    number: "01",
    title: "Join Workspace",
    description: "Sign up and invite team members into your workspace",
  },
  {
    icon: Download,
    number: "02",
    title: "Install Agent",
    description: "One install. Everything for APM, server, DB, logs, browser collection",
  },
  {
    icon: List,
    number: "03",
    title: "View Inventory Table",
    description: "See all your servers, apps, containers, apps...",
  },
  {
    icon: Map,
    number: "04",
    title: "Explore Inventory Map",
    description: "Visualize density and changes across your infrastructure",
  },
  {
    icon: TrendingUp,
    number: "05",
    title: "Track Trends",
    description: "Monitor resource usage by business unit (HR, Marketing, etc.)",
  },
  {
    icon: History,
    number: "06",
    title: "Compare History",
    description: "See what changed compared to any previous point in time",
  },
  {
    icon: Share2,
    number: "07",
    title: "Keep & Share",
    description: "Pin current state and share via URL with preserved context",
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-16 px-4 bg-[rgba(173,173,173,0.3)]">
      <div className="max-w-[1092px] mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-[40px] font-bold text-[#222] leading-tight mb-4">
            How It Works
          </h2>
          <p className="text-base text-[#757575] max-w-[450px] mx-auto leading-relaxed">
            From setup to insights in a single, streamlined flow
          </p>
        </div>

        {/* Cards Grid - 4 on top, 3 on bottom */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.slice(0, 4).map((step, index) => (
            <div
              key={index}
              className="bg-white border border-[#adadad] rounded p-5"
            >
              <div className="flex items-start gap-3.5 mb-2.5">
                <div className="w-9 h-9 bg-[#296cf2] rounded flex items-center justify-center shrink-0">
                  <step.icon className="w-[18px] h-[18px] text-white" />
                </div>
                <span className="text-[28px] font-bold text-[#adadad] leading-7">
                  {step.number}
                </span>
              </div>
              <h3 className="text-base font-bold text-[#222] mb-2.5 leading-relaxed">
                {step.title}
              </h3>
              <p className="text-sm text-[#757575] leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom row - 3 cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-5 max-w-[815px] mx-auto lg:max-w-none lg:px-[138px]">
          {steps.slice(4).map((step, index) => (
            <div
              key={index + 4}
              className="bg-white border border-[#adadad] rounded p-5"
            >
              <div className="flex items-start gap-3.5 mb-2.5">
                <div className="w-9 h-9 bg-[#296cf2] rounded flex items-center justify-center shrink-0">
                  <step.icon className="w-[18px] h-[18px] text-white" />
                </div>
                <span className="text-[28px] font-bold text-[#adadad] leading-7">
                  {step.number}
                </span>
              </div>
              <h3 className="text-base font-bold text-[#222] mb-2.5 leading-relaxed">
                {step.title}
              </h3>
              <p className="text-sm text-[#757575] leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
