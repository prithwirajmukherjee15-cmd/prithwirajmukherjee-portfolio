import { useState } from "react";
import { Link } from "wouter";
import { ThemeToggle } from "@/components/ThemeToggle";

const navLinks = [
  { href: "/", label: "rabia" },
  { href: "/cases", label: "cases" },
  { href: "/writings", label: "thoughts" },
  { href: "/resources", label: "resources" },
  { href: "/about", label: "about" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header>
      <nav className="absolute w-full lg:bg-transparent dark:lg:bg-transparent">
        <div className="max-w-7xl mx-auto px-6 md:px-12 xl:px-6">
          <div className="relative flex flex-wrap items-center justify-between gap-6 py-3 md:gap-0 md:py-4 lg:py-8">
            <div className="relative z-40 flex w-full items-center justify-between lg:w-max lg:flex-shrink-0">
              <Link href="/" className="relative z-50">
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 48 48"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="hover:scale-110 transition-transform"
                >
                  {/* Lion Head */}
                  <circle cx="24" cy="24" r="16" fill="var(--accent)" />
                  {/* Mane */}
                  <circle cx="16" cy="16" r="6" fill="var(--accent)" opacity="0.8" />
                  <circle cx="32" cy="16" r="6" fill="var(--accent)" opacity="0.8" />
                  <circle cx="12" cy="24" r="5" fill="var(--accent)" opacity="0.8" />
                  <circle cx="36" cy="24" r="5" fill="var(--accent)" opacity="0.8" />
                  <circle cx="14" cy="32" r="4" fill="var(--accent)" opacity="0.8" />
                  <circle cx="34" cy="32" r="4" fill="var(--accent)" opacity="0.8" />
                  {/* Eyes */}
                  <circle cx="20" cy="22" r="2" fill="#1b1b1b" />
                  <circle cx="28" cy="22" r="2" fill="#1b1b1b" />
                  {/* Nose */}
                  <circle cx="24" cy="26" r="1.5" fill="#1b1b1b" />
                  {/* Mouth */}
                  <path d="M 24 26 Q 22 28 20 27" stroke="#1b1b1b" strokeWidth="1" fill="none" strokeLinecap="round" />
                  <path d="M 24 26 Q 26 28 28 27" stroke="#1b1b1b" strokeWidth="1" fill="none" strokeLinecap="round" />
                </svg>
              </Link>

              <div className="relative z-40 flex items-center gap-2 lg:hidden">
                <ThemeToggle />
                <button
                  onClick={() => setMobileOpen(!mobileOpen)}
                  aria-label="Menu"
                  className="p-6 -mr-2"
                >
                  <div className="m-auto h-0.5 w-5 rounded bg-sky-900 transition dark:bg-gray-300" />
                  <div className="m-auto mt-2 h-0.5 w-5 rounded bg-sky-900 transition dark:bg-gray-300" />
                </button>
              </div>

              <div className="hidden lg:flex lg:fixed lg:inset-x-0 lg:justify-center z-30">
                <div className="relative p-3 bg-gray-950/5 backdrop-blur-2xl ring-1 ring-gray-950/10 dark:ring-gray-950/25 rounded-md border border-white/50 dark:bg-white/5 dark:border-white/5">
                  <div className="absolute inset-1 flex justify-between pointer-events-none" aria-hidden="true">
                    <div className="flex flex-col justify-between">
                      <div className="size-[3px] rounded-full bg-gray-950/30 dark:bg-white/15" />
                      <div className="size-[3px] rounded-full bg-gray-950/30 dark:bg-white/15" />
                    </div>
                    <div className="flex flex-col justify-between">
                      <div className="size-[3px] rounded-full bg-gray-950/30 dark:bg-white/15" />
                      <div className="size-[3px] rounded-full bg-gray-950/30 dark:bg-white/15" />
                    </div>
                  </div>

                  <ul className="flex gap-6 text-sm tracking-wide text-gray-600 dark:text-gray-300">
                    {navLinks.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="rounded-md px-2 py-1 md:px-4 transition hover:bg-gray-950/5 hover:text-gray-950 dark:hover:bg-white/5 dark:hover:text-white"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {mobileOpen && (
                <>
                  <div
                    className="fixed inset-0 z-30 h-screen w-screen bg-white/70 dark:bg-gray-900/80 backdrop-blur-2xl lg:hidden"
                    onClick={() => setMobileOpen(false)}
                  />
                  <div className="absolute top-16 left-1/2 z-40 mt-4 w-[calc(100%-3rem)] -translate-x-1/2 flex-wrap items-center gap-6 rounded-md bg-white p-6 shadow-lg dark:bg-[#18181b] lg:hidden">
                    <div className="relative p-3 bg-gray-950/5 backdrop-blur-2xl ring-1 ring-gray-950/10 dark:ring-gray-950/25 rounded-md border border-white/50 dark:bg-white/5 dark:border-white/5">
                      <ul className="flex flex-col gap-6 tracking-wide text-gray-600 dark:text-gray-300">
                        {navLinks.map((link) => (
                          <li key={link.href}>
                            <Link
                              href={link.href}
                              className="block rounded-md px-2 py-1 md:px-4 transition hover:bg-gray-950/5 hover:text-gray-950 dark:hover:bg-white/5 dark:hover:text-white"
                              onClick={() => setMobileOpen(false)}
                            >
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-4 w-full border-t border-gray-200 pt-4 dark:border-gray-700">
                      <Link
                        href="/contact"
                        className="block w-full rounded-lg bg-[#ffdd6d] px-4 py-2 text-center text-black hover:bg-[#ebcb63]"
                        onClick={() => setMobileOpen(false)}
                      >
                        Book an intro call
                      </Link>
                    </div>
                  </div>
                </>
              )}

              <div className="relative z-50 hidden lg:flex lg:flex-shrink-0 lg:justify-end">
                <div className="mr-4">
                  <ThemeToggle />
                </div>
                <Link
                  href="/contact"
                  className="rounded-lg bg-[#ffdd6d] px-4 py-2 text-black hover:bg-[#ebcb63] font-medium text-sm"
                >
                  Schedule eCoffee ☕
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
