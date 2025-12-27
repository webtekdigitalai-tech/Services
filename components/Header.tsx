"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-800 bg-slate-900/95 backdrop-blur supports-[backdrop-filter]:bg-slate-900/75">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center">
          <Link href="/" className="text-2xl font-bold text-white">
            Services
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex md:items-center md:space-x-8">
          <Link
            href="/tokens"
            className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
          >
            Tokens
          </Link>
          <Link
            href="/signals"
            className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
          >
            Signals
          </Link>
          <Link
            href="/predictions"
            className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
          >
            Predictions
          </Link>
          <Link
            href="/analysis"
            className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
          >
            Analysis
          </Link>
          <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700">
            Get Started
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <svg
            className="h-6 w-6 text-white"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {isMenuOpen ? (
              <path d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="space-y-1 border-t border-slate-800 bg-slate-900 px-4 py-4">
            <Link
              href="/tokens"
              className="block py-2 text-sm font-medium text-slate-300 hover:text-white"
              onClick={() => setIsMenuOpen(false)}
            >
              Tokens
            </Link>
            <Link
              href="/signals"
              className="block py-2 text-sm font-medium text-slate-300 hover:text-white"
              onClick={() => setIsMenuOpen(false)}
            >
              Signals
            </Link>
            <Link
              href="/predictions"
              className="block py-2 text-sm font-medium text-slate-300 hover:text-white"
              onClick={() => setIsMenuOpen(false)}
            >
              Predictions
            </Link>
            <Link
              href="/analysis"
              className="block py-2 text-sm font-medium text-slate-300 hover:text-white"
              onClick={() => setIsMenuOpen(false)}
            >
              Analysis
            </Link>
            <button className="mt-4 w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700">
              Get Started
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

