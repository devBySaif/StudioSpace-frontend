"use client"

import Image from "next/image"
import Link from "next/link"
import { Send } from "lucide-react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const studioLinks = [
  { label: "Explore", href: "/#featured-studios" },
  { label: "About Us", href: "/#about" },
  { label: "Host a Studio", href: "#" },
  { label: "Help Center", href: "#" },
  { label: "Contact", href: "#" },
]

const categoryLinks = [
  { label: "Photo Studios", href: "#" },
  { label: "Podcast Rooms", href: "#" },
  { label: "Music Studios", href: "#" },
  { label: "Dance Studios", href: "#" },
  { label: "Film Sets", href: "#" },
]

const socials = [
  {
    label: "Facebook",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="size-4">
        <path d="M14 8.5V6.8c0-.7.5-1.3 1.2-1.3H17V2.5h-2.3C12.6 2.5 11 4.1 11 6.2v2.3H9v3h2V21h3v-9.5h2.3l.4-3H14z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden className="size-4">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "X",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="size-3.5">
        <path d="M17.5 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.3l4.4 5.8L17.5 3zm-1.1 16.2h1.7L7.7 4.7H5.9l10.5 14.5z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="size-4">
        <path d="M22 12.2s0-3.2-.4-4.6c-.2-.8-.9-1.4-1.7-1.6C18.5 5.6 12 5.6 12 5.6s-6.5 0-7.9.4c-.8.2-1.5.8-1.7 1.6C2 9 2 12.2 2 12.2s0 3.2.4 4.6c.2.8.9 1.4 1.7 1.6 1.4.4 7.9.4 7.9.4s6.5 0 7.9-.4c.8-.2 1.5-.8 1.7-1.6.4-1.4.4-4.6.4-4.6zM10 15.2V9.2l5.2 3-5.2 3z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="size-4">
        <path d="M6.5 9H3.7v11.3h2.8V9zM5.1 3.7C4.1 3.7 3.3 4.5 3.3 5.5s.8 1.8 1.8 1.8 1.8-.8 1.8-1.8-.8-1.8-1.8-1.8zM20.3 13.4c0-3.1-1.7-4.5-3.9-4.5-1.8 0-2.6 1-3.1 1.7V9H10.5v11.3h2.8v-6.3c0-1.3.6-2.1 1.8-2.1s1.7.8 1.7 2.1v6.3h2.8v-6.9z" />
      </svg>
    ),
  },
]

export function Footer({ className }: { className?: string }) {
  return (
    <footer
      className={cn(
        "mt-2 w-full bg-[#1b3a2b] px-5 py-10 text-[#f7f5f0] sm:px-8 sm:py-12",
        className
      )}
    >
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-3">
          <a href="#" className="flex items-center gap-2.5">
            <Image
              src="/logo.svg"
              alt=""
              width={40}
              height={40}
              className="size-10"
            />
            <span className="font-serif text-xl font-semibold tracking-tight">
              StudioSpace
            </span>
          </a>
          <p className="mt-3 text-sm text-[#f7f5f0]/75">
            Rent. Create. Inspire.
          </p>
        </div>

        <nav className="lg:col-span-2" aria-label="StudioSpace">
          <h3 className="text-sm font-semibold tracking-wide uppercase">
            StudioSpace
          </h3>
          <ul className="mt-4 flex flex-col gap-2.5">
            {studioLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm text-[#f7f5f0]/75 transition-colors hover:text-[#f7f5f0]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="lg:col-span-3" aria-label="Popular categories">
          <h3 className="text-sm font-semibold tracking-wide uppercase">
            Popular Categories
          </h3>
          <ul className="mt-4 flex flex-col gap-2.5">
            {categoryLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm text-[#f7f5f0]/75 transition-colors hover:text-[#f7f5f0]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-4">
          <h3 className="text-sm font-semibold tracking-wide uppercase">
            Subscribe to our newsletter
          </h3>
          <form
            className="mt-4 flex gap-2"
            onSubmit={(e) => e.preventDefault()}
          >
            <Input
              type="email"
              name="email"
              required
              placeholder="Enter your email address"
              aria-label="Email address"
              className="h-11 flex-1 rounded-full border-[#f7f5f0]/20 bg-[#f7f5f0]/10 px-4 text-[#f7f5f0] placeholder:text-[#f7f5f0]/50 focus-visible:border-[#f7f5f0]/40 focus-visible:ring-[#f7f5f0]/20 dark:bg-transparent"
            />
            <Button
              type="submit"
              aria-label="Subscribe"
              className="size-11 shrink-0 rounded-full bg-[#f7f5f0] p-0 text-[#1b3a2b] hover:bg-white dark:bg-[#f7f5f0] dark:text-[#1b3a2b]"
            >
              <Send className="size-4" aria-hidden />
            </Button>
          </form>

          <div className="mt-5 flex items-center gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="flex size-9 items-center justify-center rounded-full border border-[#f7f5f0]/20 text-[#f7f5f0]/80 transition-colors hover:border-[#f7f5f0]/40 hover:text-[#f7f5f0]"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#f7f5f0]/15 pt-6 text-xs text-[#f7f5f0]/60 sm:flex-row sm:items-center">
        <p>© 2026 StudioSpace. All rights reserved.</p>
        <div className="flex items-center gap-5">
          <a href="#" className="transition-colors hover:text-[#f7f5f0]">
            Terms of Service
          </a>
          <a href="#" className="transition-colors hover:text-[#f7f5f0]">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  )
}
