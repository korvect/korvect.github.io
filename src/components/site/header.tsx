import { useEffect, useState } from "react"
import { ArrowDownToLine, Languages, Menu } from "lucide-react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { GithubIcon } from "@/components/site/primitives"
import { useI18n } from "@/lib/i18n"
import { GITHUB_URL } from "@/lib/releases"

export function Logo({ className }: { className?: string }) {
  return (
    <a href="#top" className={cn("flex items-center gap-2.5", className)} aria-label="Nauterm">
      <img src="/brand/app-icon.png" alt="" width={32} height={32} className="size-8 rounded-[9px]" />
      <span className="font-display text-xl font-semibold tracking-[-0.02em]">Nauterm</span>
    </a>
  )
}

export function Header() {
  const { t, lang, setLang } = useI18n()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const nav = [
    [t.nav.features, "#features"],
    [t.nav.clients, "#clients"],
    [t.nav.security, "#security"],
    [t.nav.download, "#download"],
    [t.nav.faq, "#faq"],
  ] as const

  const toggleLang = () => setLang(lang === "en" ? "zh" : "en")

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled
          ? "border-b border-border bg-abyss-900/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {nav.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-1.5 lg:flex">
          <Button variant="ghost" size="sm" onClick={toggleLang} aria-label={t.nav.languageLabel}>
            <Languages /> {t.nav.language}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            nativeButton={false}
            render={<a href={GITHUB_URL} target="_blank" rel="noreferrer" />}
          >
            <GithubIcon className="size-3.5" /> {t.nav.github}
          </Button>
          <Button size="sm" className="ml-1 px-3" nativeButton={false} render={<a href="#download" />}>
            <ArrowDownToLine /> {t.nav.download}
          </Button>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <Button variant="ghost" size="sm" onClick={toggleLang} aria-label={t.nav.languageLabel}>
            {t.nav.language}
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger render={<Button variant="ghost" size="icon" aria-label={t.nav.menu} />}>
              <Menu />
            </SheetTrigger>
            <SheetContent side="right" className="w-full border-border bg-abyss-900 sm:max-w-sm">
              <SheetHeader>
                <SheetTitle className="sr-only">{t.nav.menu}</SheetTitle>
                <Logo />
              </SheetHeader>
              <nav aria-label="Mobile" className="flex flex-col px-4">
                {nav.map(([label, href]) => (
                  <a
                    key={href}
                    href={href}
                    onClick={() => setOpen(false)}
                    className="font-display border-b border-border py-4 text-2xl"
                  >
                    {label}
                  </a>
                ))}
              </nav>
              <div className="mt-auto grid gap-2 p-4">
                <Button
                  size="lg"
                  className="h-11"
                  nativeButton={false}
                  render={<a href="#download" onClick={() => setOpen(false)} />}
                >
                  <ArrowDownToLine /> {t.nav.download}
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-11"
                  nativeButton={false}
                  render={<a href={GITHUB_URL} target="_blank" rel="noreferrer" />}
                >
                  <GithubIcon className="size-4" /> {t.nav.github}
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
