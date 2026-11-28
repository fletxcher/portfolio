import { SiteNav } from "@/components/site-nav"

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteNav />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 pb-16 lg:px-6">
        {children}
      </main>
    </>
  )
}
