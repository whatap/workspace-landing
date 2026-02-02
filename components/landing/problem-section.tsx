"use client";

import { Lock, Layers, Puzzle, FolderTree } from "lucide-react";

const problems = [
  {
    icon: Lock,
    title: "Complex Permissions",
    description: "Integrated dashboards have tangled ownership and access control across projects",
  },
  {
    icon: Layers,
    title: "Scattered Tools",
    description: "Grey-zone products like Kafka, Milvus, VectorDB require separate operations and support",
  },
  {
    icon: Puzzle,
    title: "Multi-Project Challenges",
    description: "AI-based analysis and automation require external permission and data scope alignment",
  },
  {
    icon: FolderTree,
    title: "Project-Centric Limits",
    description: "AP, Server, and DB are technically separated with different owners, creating silos",
  },
];

export function ProblemSection() {
  return (
    <section className="py-16 px-4 bg-[rgba(173,173,173,0.3)]">
      <div className="max-w-[1092px] mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-[40px] font-bold text-[#222] leading-tight mb-4">
            Why Workspace?
          </h2>
          <p className="text-base text-[#757575] max-w-[587px] mx-auto leading-relaxed">
            Traditional project-centric operations create complexity. Workspace solves this by elevating tenants to workspaces, providing a unified experience.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="bg-white border border-[#adadad] rounded p-5 min-h-[200px]"
            >
              <problem.icon className="w-9 h-9 text-[#296cf2] mb-4" />
              <h3 className="text-base font-bold text-[#222] mb-2 leading-relaxed">
                {problem.title}
              </h3>
              <p className="text-sm text-[#757575] leading-relaxed">
                {problem.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
