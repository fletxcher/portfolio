"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { profile } from "@/lib/portfolio"
import { cn } from "@/lib/utils"

const links = [
  { href: "/", label: "dashboard" },
  { href: "/projects", label: "projects" },
]

export function SiteNav() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-40 border-b bg-background/70 backdrop-blur-md">
      <nav className="flex h-14 w-full items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="text-primary">&gt;_</span>
          <span>fletcher</span>
          <span className="cursor" aria-hidden />
        </Link>
        <div className="flex items-center gap-1 text-sm">
          {links.map((l) => {
            const active =
              l.href === "/" ? pathname === "/" : pathname.startsWith(l.href)
            return (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "rounded-md px-3 py-1.5 transition-colors hover:bg-accent hover:text-foreground",
                  active ? "bg-accent text-primary" : "text-muted-foreground"
                )}
              >
                {l.label}
              </Link>
            )
          })}
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-md px-3 py-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground sm:block"
          >
            github ↗
          </a>
        </div>
      </nav>
    </header>
  )
}
