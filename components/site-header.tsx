"use client"

import { usePathname } from "next/navigation"

import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { getProject } from "@/lib/portfolio"

function titleFor(pathname: string) {
  if (pathname === "/") return "Dashboard"
  if (pathname === "/projects") return "Projects"
  const slug = pathname.split("/")[2]
  return (slug && getProject(slug)?.title) || "Projects"
}

export function SiteHeader() {
  const pathname = usePathname()

  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mx-2 h-4 data-vertical:self-auto"
        />
        <h1 className="truncate text-base font-medium">{titleFor(pathname)}</h1>
      </div>
    </header>
  )
}
