"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { Menu, Moon, Sun, X } from "lucide-react"
import { cn } from "cn"

const links: { label: string; href: string; active?: boolean }[] = [
  { label: "Home", href: "#", active: true },
  { label: "Explore Studios", href: "#explore" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "About Us", href: "#about" },
]

export function Navbar({ className }: { className?: string }) {
  const [dark, setDark] = React.useState(false)
  const [menuOpen, setMenuOpen] = React.useState(false)
  const menuRef = React.useRef<HTMLDivElement>(null)

  const toggleDark = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle("dark", next)
  }

  React.useEffect(() => {
    if (!menuOpen) return

    const onPointerDown = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false)
    }

    document.addEventListener("pointerdown", onPointerDown)
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("pointerdown", onPointerDown)
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [menuOpen])

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full bg-[#f7f5f0] dark:bg-zinc-900",
        className
      )}
    >
      <div className="relative">
        <div className="flex h-14 w-full items-center justify-between gap-3 border-b border-zinc-900/10 px-3 sm:h-16 sm:gap-6 sm:px-5 md:px-8 dark:border-white/10">
          <a
            href="#"
            className="flex min-w-0 shrink items-center gap-2 sm:gap-2.5"
            onClick={() => setMenuOpen(false)}
          >
            <Image
              src="/logo.svg"
              alt="StudioSpace"
              width={40}
              height={40}
              className="size-9 shrink-0 sm:size-10"
              priority
            />
            <span className="truncate font-serif text-lg font-semibold tracking-tight text-[#1f2d1a] sm:text-xl dark:text-[#f7f5f0]">
              StudioSpace
            </span>
          </a>

          <nav
            className="hidden items-center gap-5 lg:flex xl:gap-8"
            aria-label="Primary"
          >
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={cn(
                  "whitespace-nowrap text-sm text-zinc-700 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white",
                  link.active &&
                    "font-medium text-zinc-950 underline decoration-2 underline-offset-8 dark:text-white"
                )}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
              onClick={toggleDark}
              className="flex size-9 items-center justify-center rounded-full text-zinc-700 transition-colors hover:bg-zinc-900/5 hover:text-zinc-950 sm:size-10 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white"
            >
              {dark ? (
                <Sun className="size-4 sm:size-4.5" />
              ) : (
                <Moon className="size-4 sm:size-4.5" />
              )}
            </button>

            <div className="hidden items-center gap-2 sm:flex">
              <Link
                href="/login"
                className="inline-flex h-8 items-center justify-center rounded-full border border-zinc-900/15 px-4 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-900/5 hover:text-zinc-950 lg:px-5 dark:border-white/20 dark:text-white dark:hover:bg-white/10"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="inline-flex h-8 items-center justify-center rounded-full bg-[#1b3a2b] px-4 text-sm font-medium text-[#f7f5f0] transition-colors hover:bg-[#1b3a2b]/90 lg:px-5 dark:bg-[#f7f5f0] dark:text-[#1b3a2b] dark:hover:bg-[#f7f5f0]/90"
              >
                Register
              </Link>
            </div>

            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((v) => !v)}
              className="flex size-9 items-center justify-center rounded-full text-zinc-700 transition-colors hover:bg-zinc-900/5 hover:text-zinc-950 sm:size-10 lg:hidden dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white"
            >
              {menuOpen ? (
                <X className="size-5" aria-hidden />
              ) : (
                <Menu className="size-5" aria-hidden />
              )}
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          ref={menuRef}
          hidden={!menuOpen}
          className="absolute left-0 right-0 top-full overflow-hidden border-b border-zinc-900/10 bg-[#f7f5f0] shadow-xl lg:hidden dark:border-white/10 dark:bg-zinc-900"
        >
          <nav className="flex flex-col gap-1 p-3 sm:p-4" aria-label="Mobile">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={cn(
                  "rounded-2xl px-4 py-3 text-sm text-zinc-700 transition-colors hover:bg-zinc-900/5 hover:text-zinc-950 sm:text-base dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white",
                  link.active &&
                    "bg-zinc-900/5 font-medium text-zinc-950 dark:bg-white/10 dark:text-white"
                )}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-2 border-t border-zinc-900/10 p-3 sm:flex-row sm:p-4 dark:border-white/10">
            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="inline-flex h-12 flex-1 items-center justify-center rounded-full border border-zinc-900/15 px-4 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-900/5 hover:text-zinc-950 sm:hidden dark:border-white/20 dark:text-white dark:hover:bg-white/10"
            >
              Login
            </Link>
            <Link
              href="/register"
              onClick={() => setMenuOpen(false)}
              className="inline-flex h-12 flex-1 items-center justify-center rounded-full bg-[#1b3a2b] px-4 text-sm font-medium text-[#f7f5f0] transition-colors hover:bg-[#1b3a2b]/90 sm:hidden dark:bg-[#f7f5f0] dark:text-[#1b3a2b] dark:hover:bg-[#f7f5f0]/90"
            >
              Register
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
