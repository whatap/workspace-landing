"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 border-b border-[#adadad]">
      <div className="max-w-[1120px] mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-[#296cf2] rounded" />
            <span className="text-xl font-bold text-[#222]">Workspace</span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-5">
            <Link href="#features" className="text-sm text-[#222] hover:text-[#296cf2] transition-colors">
              Features
            </Link>
            <Link href="#pricing" className="text-sm text-[#222] hover:text-[#296cf2] transition-colors">
              Pricing
            </Link>
            <Link href="#docs" className="text-sm text-[#222] hover:text-[#296cf2] transition-colors">
              Docs
            </Link>
          </nav>

          {/* CTA Button */}
          <Button className="bg-[#296cf2] hover:bg-[#1e5ad9] text-white text-xs h-8 px-3.5 rounded">
            Get Started Free
          </Button>
        </div>
      </div>
    </header>
  );
}
