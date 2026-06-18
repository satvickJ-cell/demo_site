"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isHome = pathname === "/";

  return (
    <header className="fixed top-0 w-full z-50 glass-nav shadow-sm border-b border-surface-container-low/50">
      <div className="flex justify-between items-center px-8 py-4 w-full max-w-7xl mx-auto">
        {/* Brand Logo */}
        <Link
          href="/"
          className="font-headline text-2xl font-bold text-primary tracking-tight"
        >
          Alexandria Dental
        </Link>

        {/* Navigation Links (Web) */}
        <nav className="hidden md:flex space-x-8">
          <Link
            className={`font-label text-sm tracking-wide pb-1 transition-all ${
              isHome
                ? "text-primary font-bold border-b-2 border-primary"
                : "text-on-surface-variant hover:text-primary"
            }`}
            href="/#practice"
          >
            Our Practice
          </Link>
          <Link
            className="text-on-surface-variant hover:text-primary transition-all font-label text-sm tracking-wide pb-1"
            href="/#specialists"
          >
            Specialists
          </Link>
          <Link
            className="text-on-surface-variant hover:text-primary transition-all font-label text-sm tracking-wide pb-1"
            href="/#reviews"
          >
            Reviews
          </Link>
          <Link
            className="text-on-surface-variant hover:text-primary transition-all font-label text-sm tracking-wide pb-1"
            href="/#schedule"
          >
            Schedule
          </Link>
        </nav>

        {/* Trailing Action */}
        <div className="hidden md:block">
          {pathname !== "/book" && (
            <Link
              href="/book"
              className="inline-flex btn-primary px-6 py-2.5 rounded-full font-label font-medium text-sm transition-transform active:scale-95 shadow-sm"
            >
              Book Appointment
            </Link>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-on-surface-variant p-2 focus:outline-none"
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined text-3xl">
            {mobileMenuOpen ? "close" : "menu"}
          </span>
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-[65px] left-0 w-full bg-surface-container-lowest border-b border-surface-container-high shadow-lg z-40 p-6 flex flex-col space-y-4">
          <Link
            onClick={() => setMobileMenuOpen(false)}
            className="text-on-surface-variant hover:text-primary font-label text-base py-2 border-b border-surface-container-low"
            href="/#practice"
          >
            Our Practice
          </Link>
          <Link
            onClick={() => setMobileMenuOpen(false)}
            className="text-on-surface-variant hover:text-primary font-label text-base py-2 border-b border-surface-container-low"
            href="/#specialists"
          >
            Specialists
          </Link>
          <Link
            onClick={() => setMobileMenuOpen(false)}
            className="text-on-surface-variant hover:text-primary font-label text-base py-2 border-b border-surface-container-low"
            href="/#reviews"
          >
            Reviews
          </Link>
          <Link
            onClick={() => setMobileMenuOpen(false)}
            className="text-on-surface-variant hover:text-primary font-label text-base py-2 border-b border-surface-container-low"
            href="/#schedule"
          >
            Schedule
          </Link>
          {pathname !== "/book" && (
            <Link
              onClick={() => setMobileMenuOpen(false)}
              href="/book"
              className="w-full btn-primary px-6 py-3 rounded-full font-label font-medium text-base text-center shadow-sm block"
            >
              Book Appointment
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
