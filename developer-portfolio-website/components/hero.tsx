"use client"

import { useState, useEffect } from "react"
import { useTranslations } from "next-intl"
import Image from "next/image"

export function Hero() {
  const [displayText, setDisplayText] = useState("")
  const fullText = "whoami"
  const t = useTranslations("hero")

  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index))
        index++
      } else {
        clearInterval(timer)
      }
    }, 150)

    return () => clearInterval(timer)
  }, [])

  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 md:pt-32 md:pb-24">
      <div className="max-w-4xl">
        <div className="mb-8 space-y-1 font-mono text-xs sm:text-sm text-muted-foreground">
          <p>{t("boot")}</p>
          <p>{t("loading")}</p>
          <p className="text-primary">{t("ready")}</p>
        </div>

        <div className="mb-8 font-mono">
          <p className="text-muted-foreground text-sm sm:text-base mb-2">
            <span className="text-primary">safer@portfolio</span>:<span className="text-accent">~</span>$ {displayText}
            <span className="cursor-blink text-primary">_</span>
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-8 items-center justify-between pl-0 sm:pl-4 border-l-2 border-primary/30">
          {/* Profile image - left side */}
          <div className="flex-shrink-0">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 border-2 border-primary/50 overflow-hidden">
              <Image
                src="/cool.jpg"
                alt={t("name")}
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-500"
                priority
              />
              <div className="absolute inset-0 border border-primary/20 pointer-events-none" />
            </div>
          </div>

          {/* Info */}
          <div className="space-y-3 flex-1 min-w-0">
            <p className="text-secondary font-mono text-sm">{t("output")}</p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary leading-tight text-glow">
              {t("name")}
            </h1>
            <p className="text-base sm:text-lg text-foreground/90 font-mono">
              <span className="text-accent">{t("role")}</span> {t("roleValue")}
            </p>
            <p className="text-sm sm:text-base text-foreground/90 font-mono">
              <span className="text-accent">{t("stack")}</span> Node.js • Hono.js • PostgreSQL • Drizzle
            </p>
            <p className="text-base sm:text-lg text-foreground/90 font-mono">
              <span className="text-accent">{t("status")}</span>{" "}
              <span className="text-primary">{t("statusValue")}</span>
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap gap-4 font-mono text-sm">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary/10 text-primary border border-primary hover:bg-primary hover:text-background transition-all"
          >
            <span>{">"}</span>
            {t("contactBtn")}
          </a>

          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-secondary/10 text-secondary border border-secondary hover:bg-secondary hover:text-background transition-all"
          >
            <span>{">"}</span>
            {t("projectsBtn")}
          </a>
        </div>
      </div>
    </section>
  )
}
