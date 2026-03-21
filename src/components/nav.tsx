"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

export function Nav() {
  const [open, setOpen] = useState(false);
  const path = usePathname();

  const links = [
    { href: "/analyze", label: "Analyze Bill" },
    { href: "/features", label: "Features" },
    { href: "/pricing", label: "Pricing" },
    { href: "/docs", label: "Guide" },
  ];

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-slate-900">
          <span className="text-2xl">🛡️</span>
          <span>MedBill Shield</span>
        </Link>

        <div className="hidden md:flex items-center gap-6 text-sm text-slate-600">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`hover:text-blue-600 transition ${path === l.href ? "text-blue-600 font-medium" : ""}`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <Link
          href="/analyze"
          className="hidden md:block bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition"
        >
          Analyze My Bill
        </Link>

        <button
          className="md:hidden p-2 text-slate-600 hover:text-slate-900"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-slate-100 bg-white px-4 py-4 flex flex-col gap-3">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-slate-700 hover:text-blue-600 py-1"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/analyze"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-center font-semibold mt-2"
            onClick={() => setOpen(false)}
          >
            Analyze My Bill
          </Link>
        </div>
      )}
    </nav>
  );
}
