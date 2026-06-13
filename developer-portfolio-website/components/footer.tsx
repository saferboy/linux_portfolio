"use client"

import { useTranslations } from "next-intl"

export function Footer() {
  const t = useTranslations("footer")
  const tHero = useTranslations("hero")
  const year = new Date().getFullYear()
  const date = new Date().toLocaleString()
  const name = tHero("name")

  return (
    <footer className="py-12 border-t border-primary/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto font-mono">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-sm">
            <div>
              <p className="text-primary mb-2 text-glow-subtle">safer@portfolio:~$</p>
              <p className="text-muted-foreground text-xs">{t("copyright", { year, name })}</p>
            </div>

            <div className="flex flex-wrap gap-4 text-xs">
              <a href="#about" className="text-muted-foreground hover:text-primary transition-colors">
                {t("about")}
              </a>
              <a href="#projects" className="text-muted-foreground hover:text-primary transition-colors">
                {t("projects")}
              </a>
              <a href="#articles" className="text-muted-foreground hover:text-primary transition-colors">
                {t("articles")}
              </a>
              <a href="#contact" className="text-muted-foreground hover:text-primary transition-colors">
                {t("contact")}
              </a>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-primary/10">
            <p className="text-xs text-muted-foreground text-center md:text-left" suppressHydrationWarning>{t("uptime", { date })}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
