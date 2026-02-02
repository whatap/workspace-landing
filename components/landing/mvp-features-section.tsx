"use client";

import { Server, Building2, LayoutDashboard, Plug, Database } from "lucide-react";

const features = [
  {
    icon: Server,
    title: "Inventory Service",
    subtitle: "Single source of truth for all servers",
    items: [
      "Centralized server count, specs, tags, and groups",
      "Track additions, removals, and spec changes",
      "Complete change history and comparison tools",
    ],
  },
  {
    icon: Building2,
    title: "Business Unit Aggregation",
    subtitle: "Operational KPIs by department",
    items: [
      "Core and memory totals by HR, Marketing, B1, B2, etc.",
      "Pre-aggregated daily data for instant access",
      "Increase/decrease reports over time",
    ],
  },
  {
    icon: LayoutDashboard,
    title: "Unified Flexboard",
    subtitle: "Integrated dashboard with clear ownership",
    items: [
      "Workspace and group-based attribution",
      "Simplified sharing and permissions",
      "No more tangled access control",
    ],
  },
  {
    icon: Plug,
    title: "Open Source Integration",
    subtitle: "Entry point for existing stacks",
    items: [
      "Easy Prometheus/Grafana sync for onboarding",
      "Add metrics via WhaTap collector plugin",
      "Zero-lift migration integration support",
    ],
  },
  {
    icon: Database,
    title: "Data Sovereignty",
    subtitle: "Own your operational data",
    items: [
      "Export to Parquet format",
      "Store in your own S3 bucket",
      "Break free from data hostage pricing",
    ],
  },
];

export function MVPFeaturesSection() {
  return (
    <section className="py-16 px-4">
      <div className="max-w-[1092px] mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-[40px] font-bold text-[#222] leading-tight mb-4">
            MVP Features
          </h2>
          <p className="text-base text-[#757575] max-w-[588px] mx-auto leading-relaxed">
            Proven value through integrated operational experience, not just promises
          </p>
        </div>

        {/* Cards Grid - 2 columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {features.slice(0, 4).map((feature, index) => (
            <div
              key={index}
              className="bg-white border border-[#adadad] rounded-md p-7"
            >
              <div className="flex items-start gap-3.5 mb-5">
                <div className="w-[42px] h-[42px] bg-[#296cf2] rounded flex items-center justify-center shrink-0">
                  <feature.icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#222] leading-7">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-[#757575] leading-relaxed">
                    {feature.subtitle}
                  </p>
                </div>
              </div>
              <ul className="space-y-2 pl-14">
                {feature.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-[#296cf2] rounded-full mt-2 shrink-0" />
                    <span className="text-sm text-[#222] leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Last card centered */}
        <div className="max-w-[490px] mx-auto mt-5">
          {features.slice(4, 5).map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div key={index} className="bg-white border border-[#adadad] rounded-md p-7">
                <div className="flex items-start gap-3.5 mb-5">
                  <div className="w-[42px] h-[42px] bg-[#296cf2] rounded flex items-center justify-center shrink-0">
                    <IconComponent className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#222] leading-7">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-[#757575] leading-relaxed">
                      {feature.subtitle}
                    </p>
                  </div>
                </div>
                <ul className="space-y-2 pl-14">
                  {feature.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 bg-[#296cf2] rounded-full mt-2 shrink-0" />
                      <span className="text-sm text-[#222] leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
