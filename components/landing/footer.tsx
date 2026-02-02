"use client";

import Link from "next/link";

const footerLinks = {
  Product: ["Features", "Pricing", "Updates"],
  Resources: ["Documentation", "Guides", "Support"],
  Company: ["About", "Blog", "Careers"],
  Legal: ["Terms of Service", "Privacy Policy"],
};

export function Footer() {
  return (
    <footer className="bg-white border-t border-[#adadad]">
      <div className="max-w-[1092px] mx-auto px-4 py-10">
        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-7 mb-10">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-bold text-[#222] mb-3.5">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-sm text-[#757575] hover:text-[#296cf2] transition-colors"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Copyright */}
        <div className="border-t border-[#adadad] pt-7">
          <p className="text-sm text-[#757575] text-center">
            © 2026 Workspace. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
