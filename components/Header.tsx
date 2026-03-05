"use client";

import Link from "next/link";
import { useState } from "react";

const nav = [
  {
    label: "Solutions",
    href: "#",
    children: [
      { label: "Opérateurs & Carriers", href: "/solutions/operateurs" },
      { label: "Revendeurs", href: "/solutions/revendeurs" },
      { label: "Intégrateurs & IA", href: "/solutions/integrateurs" },
    ],
  },
  {
    label: "Produits",
    href: "#",
    children: [
      { label: "Carrier SIP Haute Capacité", href: "/produits/carrier-sip" },
      { label: "Terminaison VoIP A–Z", href: "/produits/terminaison-voip-a-z" },
      { label: "Tarifs Dégressifs", href: "/produits/tarifs-degressifs" },
      { label: "Minutes Prépayées", href: "/produits/minutes-prepayees" },
    ],
  },
  { label: "Infrastructure", href: "/infrastructure" },
  { label: "Technologie & IA", href: "/technologie" },
  { label: "Tarifs", href: "/tarifs" },
  { label: "Partenaires", href: "/partenaires" },
  {
    label: "Ressources",
    href: "#",
    children: [
      { label: "Blog", href: "/ressources/blog" },
      { label: "Documentation API", href: "/ressources/documentation-api" },
      { label: "Glossaire", href: "/ressources/glossaire" },
    ],
  },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 bg-navy-800 border-b border-navy-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">DV</span>
            </div>
            <span className="text-white font-bold text-lg tracking-tight">
              Data VoIP Solutions
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {nav.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button className="flex items-center gap-1 px-3 py-2 text-sm text-gray-300 hover:text-white transition-colors rounded-md">
                    {item.label}
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {openDropdown === item.label && (
                    <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-1 z-50">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-brand transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-3 py-2 text-sm text-gray-300 hover:text-white transition-colors rounded-md"
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/contact"
              className="text-sm text-gray-300 hover:text-white transition-colors"
            >
              Interconnexion SIP
            </Link>
            <Link
              href="/tarifs"
              className="btn-primary text-sm py-2 px-4"
            >
              Grille tarifaire
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden text-gray-300 hover:text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            {mobileOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-navy-700 border-t border-navy-600">
          <div className="px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto">
            {nav.map((item) =>
              item.children ? (
                <div key={item.label}>
                  <p className="px-3 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    {item.label}
                  </p>
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block px-6 py-2 text-sm text-gray-300 hover:text-white"
                      onClick={() => setMobileOpen(false)}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block px-3 py-2 text-sm text-gray-300 hover:text-white"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              )
            )}
            <div className="pt-4 border-t border-navy-600 flex flex-col gap-2">
              <Link href="/contact" className="btn-outline-white text-sm justify-center" onClick={() => setMobileOpen(false)}>
                Demander une interconnexion
              </Link>
              <Link href="/tarifs" className="btn-primary text-sm justify-center" onClick={() => setMobileOpen(false)}>
                Grille tarifaire
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
