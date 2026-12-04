"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  Building2,
  CalendarDays,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Plus,
  Sun,
  X,
} from "lucide-react"
import { cn } from "cn"

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { toast } from "@/components/ui/toast"
import { authClient } from "@/lib/auth-client"

const links = [
  { label: "Home", href: "/" },
  { label: "Explore Studios", href: "/#featured-studios" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "About Us", href: "/#about" },
]

type AccountMenuProps = {
  user: {
    name: string
    email: string
    image?: string | null
  }
  onSignOut: () => void
}

function AccountMenu({ user, onSignOut }: AccountMenuProps) {
  const initials =
    user.name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase() || "U"

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Open account menu"
        className="flex items-center gap-1.5 rounded-full border border-zinc-900/10 bg-white p-1 transition-colors hover:bg-zinc-50 dark:border-white/15 dark:bg-zinc-900 dark:hover:bg-zinc-800"
      >
        <Avatar>
          <AvatarImage src={user.image ?? undefined} alt={user.name} />
          <AvatarFallback className="bg-[#1b3a2b] text-xs font-medium text-white">
            {initials}
          </AvatarFallback>
        </Avatar>
        <ChevronDown className="mr-1 size-4 text-zinc-600 dark:text-zinc-300" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={8} className="w-64">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="px-3 py-3">
            <div className="flex min-w-0 items-center gap-3">
              <Avatar size="lg">
                <AvatarImage src={user.image ?? undefined} alt={user.name} />
                <AvatarFallback className="bg-[#1b3a2b] font-medium text-white">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">
                  {user.name}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {user.email}
                </p>
              </div>
            </div>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem render={<Link href="/dashboard" />}>
          <LayoutDashboard aria-hidden />
          Dashboard
        </DropdownMenuItem>
        <DropdownMenuItem render={<Link href="/add-studio" />}>
          <Plus aria-hidden />
          Add New Studio
        </DropdownMenuItem>
        <DropdownMenuItem render={<Link href="/my-studios" />}>
          <Building2 aria-hidden />
          My Studio Listings
        </DropdownMenuItem>
        <DropdownMenuItem render={<Link href="/my-bookings" />}>
          <CalendarDays aria-hidden />
          My Bookings
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={onSignOut}
          className="text-red-600 focus:text-red-600"
        >
          <LogOut aria-hidden />
          Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function Navbar({ className }: { className?: string }) {
  return (
    <React.Suspense
      fallback={
        <header
          aria-hidden="true"
          className={cn(
            "sticky top-0 z-50 h-14 w-full border-b border-zinc-900/10 bg-[#f7f5f0] sm:h-16 dark:border-white/10 dark:bg-zinc-900",
            className
          )}
        />
      }
    >
      <NavbarContent className={className} />
    </React.Suspense>
  )
}

function NavbarContent({ className }: { className?: string }) {
  const router = useRouter()
  const pathname = usePathname()
  const { data: session, isPending } = authClient.useSession()
  const [dark, setDark] = React.useState(false)
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [activeHash, setActiveHash] = React.useState("")
  const menuRef = React.useRef<HTMLDivElement>(null)

  const handleSignOut = async () => {
    const { error } = await authClient.signOut()
    if (error) {
      toast.add({
        type: "error",
        title: "Unable to log out",
        description: error.message ?? "Please try again.",
      })
      return
    }

    toast.add({
      type: "success",
      title: "Signed out",
      description: "You have been logged out.",
    })
    router.replace("/")
    router.refresh()
  }

  const toggleDark = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle("dark", next)
    localStorage.setItem("studiospace-theme", next ? "dark" : "light")
  }

  React.useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"))
  }, [])

  React.useEffect(() => {
    const syncHash = () => setActiveHash(window.location.hash)
    syncHash()
    window.addEventListener("hashchange", syncHash)
    return () => window.removeEventListener("hashchange", syncHash)
  }, [pathname])

  const isLinkActive = (href: string) => {
    if (href === "/") return pathname === "/" && !activeHash
    if (href === "/studios") {
      return pathname === "/studios" || pathname.startsWith("/studios/")
    }
    if (href.startsWith("/#")) {
      return pathname === "/" && activeHash === href.slice(1)
    }
    return pathname === href || pathname.startsWith(`${href}/`)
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
          <Link
            href="/"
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
          </Link>

          <nav
            className="hidden items-center gap-5 lg:flex xl:gap-8"
            aria-label="Primary"
          >
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => {
                  setActiveHash(link.href.startsWith("/#") ? link.href.slice(1) : "")
                  setMenuOpen(false)
                }}
                aria-current={isLinkActive(link.href) ? "page" : undefined}
                className={cn(
                  "whitespace-nowrap text-sm text-zinc-700 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white",
                  isLinkActive(link.href) &&
                    "font-medium text-zinc-950 underline decoration-2 underline-offset-8 dark:text-white"
                )}
              >
                {link.label}
              </Link>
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
              {session?.user ? (
                <AccountMenu user={session.user} onSignOut={handleSignOut} />
              ) : !isPending ? (
                <>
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
                </>
              ) : null}
            </div>

            {session?.user && (
              <div className="sm:hidden">
                <AccountMenu user={session.user} onSignOut={handleSignOut} />
              </div>
            )}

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
              <Link
                key={link.label}
                href={link.href}
                onClick={() => {
                  setActiveHash(link.href.startsWith("/#") ? link.href.slice(1) : "")
                  setMenuOpen(false)
                }}
                aria-current={isLinkActive(link.href) ? "page" : undefined}
                className={cn(
                  "rounded-2xl px-4 py-3 text-sm text-zinc-700 transition-colors hover:bg-zinc-900/5 hover:text-zinc-950 sm:text-base dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white",
                  isLinkActive(link.href) &&
                    "bg-zinc-900/5 font-medium text-zinc-950 dark:bg-white/10 dark:text-white"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {!session?.user && !isPending && (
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
          )}
        </div>
      </div>
    </header>
  )
}
