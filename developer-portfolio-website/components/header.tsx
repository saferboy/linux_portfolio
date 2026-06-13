"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { useLocale, useTranslations } from "next-intl"
import { usePathname, useRouter } from "next/navigation"

const localeLabels: Record<string, string> = {
  en: "EN",
  uz: "UZ",
  ru: "RU",
}

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const t = useTranslations("header")
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const savedScrollY = useRef<number>(0)

  const navItems = [
    { label: t("nav.about"), href: "#about" },
    { label: t("nav.projects"), href: "#projects" },
    { label: t("nav.articles"), href: "#articles" },
    { label: t("nav.contact"), href: "#contact" },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    window.scrollTo(0, savedScrollY.current)
  }, [locale])

  function switchLocale(newLocale: string) {
    savedScrollY.current = window.scrollY
    const segments = pathname.split("/")
    segments[1] = newLocale
    router.push(segments.join("/"), { scroll: false })
  }

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-sm border-b border-primary/30" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link
            href={`/${locale}`}
            className="font-mono text-sm text-primary hover:text-secondary transition-colors text-glow-subtle"
          >
            {t("brand")}
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-mono text-muted-foreground hover:text-primary transition-colors hover:text-glow-subtle"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 font-mono text-xs">
            {(["en", "uz", "ru"] as const).map((loc) => (
              <button
                key={loc}
                onClick={() => switchLocale(loc)}
                className={`px-2 py-1 border transition-all ${
                  locale === loc
                    ? "border-primary text-primary bg-primary/10"
                    : "border-primary/30 text-muted-foreground hover:border-primary/60 hover:text-primary"
                }`}
              >
                {localeLabels[loc]}
              </button>
            ))}

            <button className="md:hidden ml-2 p-2 text-primary hover:text-secondary transition-colors" aria-label="Menu">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
