"use client"

import type React from "react"
import { useState } from "react"
import { useTranslations } from "next-intl"

export function Contact() {
  const [command, setCommand] = useState("")
  const [output, setOutput] = useState<string[]>([])
  const t = useTranslations("contact")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (command.toLowerCase().includes("mail")) {
      setOutput((prev) => [...prev, `$ ${command}`, t("sending"), t("success"), ""])
      setCommand("")
    } else {
      setOutput((prev) => [...prev, `$ ${command}`, t("commandError"), ""])
      setCommand("")
    }
  }

  return (
    <section id="contact" className="py-20 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 font-mono">
            <p className="text-muted-foreground text-sm mb-1">
              <span className="text-primary">safer@portfolio</span>:<span className="text-accent">~</span>$ {t("command")}
            </p>
            <p className="text-secondary text-xs">{t("displaying")}</p>
          </div>

          <div className="space-y-8">
            <div className="pl-0 sm:pl-6 border-l-2 border-primary/30 space-y-4 font-mono text-sm">
              <div>
                <p className="text-secondary mb-2">{t("emailLabel")}</p>
                <a
                  href="mailto:muxtordev@gmail.com"
                  className="text-primary hover:text-secondary transition-colors hover:text-glow-subtle pl-4"
                >
                  muxtordev@gmail.com
                </a>
              </div>

              <div>
                <p className="text-secondary mb-2">{t("locationLabel")}</p>
                <p className="text-foreground/80 pl-4">{t("locationValue")}</p>
              </div>

              <div>
                <p className="text-secondary mb-2">{t("availabilityLabel")}</p>
                <p className="text-primary pl-4">{t("availabilityValue")}</p>
              </div>
            </div>

            <div className="border border-primary/30 bg-card/20">
              <div className="border-b border-primary/30 px-4 py-2 bg-primary/5">
                <p className="font-mono text-xs text-muted-foreground">{t("terminalTitle")}</p>
              </div>

              <div className="p-4 font-mono text-sm min-h-[200px] max-h-[400px] overflow-y-auto">
                {output.map((line, index) => (
                  <p
                    key={index}
                    className={
                      line.startsWith("$")
                        ? "text-primary mb-1"
                        : line.startsWith("✓")
                          ? "text-secondary mb-1"
                          : "text-foreground/70 mb-1"
                    }
                  >
                    {line}
                  </p>
                ))}

                <form onSubmit={handleSubmit} className="flex items-center gap-2">
                  <span className="text-primary">$</span>
                  <input
                    type="text"
                    value={command}
                    onChange={(e) => setCommand(e.target.value)}
                    className="flex-1 bg-transparent border-none outline-none text-foreground terminal-focus font-mono"
                    placeholder={t("placeholder")}
                    autoFocus
                  />
                </form>
              </div>

              <div className="border-t border-primary/30 px-4 py-2 bg-primary/5">
                <p className="font-mono text-xs text-muted-foreground">{t("footerHint")}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 font-mono text-sm">
              <a
                href="https://github.com/saferboy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                [github]
              </a>
              <a
                href="https://t.me/saferboy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                [telegram]
              </a>
              <a
                href="https://instagram.com/the_mukhtor"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                [instagram]
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
