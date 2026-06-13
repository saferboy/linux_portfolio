import { getTranslations } from "next-intl/server"

const skills = [
  { category: "languages", items: ["TypeScript", "JavaScript", "Python", "SQL"] },
  { category: "frameworks", items: ["Node.js", "Hono.js", "PostgreSQL", "Drizzle"] },
  { category: "databases", items: ["PostgreSQL", "MongoDB", "Redis", "Supabase"] },
  { category: "tools", items: ["Git", "Docker", "AWS", "Vercel"] },
]

export async function About() {
  const t = await getTranslations("about")

  return (
    <section id="about" className="py-20 md:py-32 border-y border-primary/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8 font-mono">
            <p className="text-muted-foreground text-sm mb-1">
              <span className="text-primary">safer@portfolio</span>:<span className="text-accent">~</span>$ {t("command")}
            </p>
            <p className="text-secondary text-xs">{t("displaying")}</p>
          </div>

          <div className="space-y-12">
            <div className="pl-0 sm:pl-6 border-l-2 border-primary/30">
              <p className="text-sm text-secondary font-mono mb-3">{t("readmeFile")}</p>
              <div className="space-y-4 text-foreground/90 leading-relaxed">
                <p className="font-mono text-sm sm:text-base">{t("heading")}</p>
                <p className="font-mono text-sm sm:text-base pl-4">{t("bio1")}</p>
                <p className="font-mono text-sm sm:text-base pl-4">{t("bio2")}</p>
              </div>
            </div>

            <div>
              <p className="text-secondary font-mono text-sm mb-6">{t("skillsFile")}</p>
              <div className="grid sm:grid-cols-2 gap-6">
                {skills.map((skill) => (
                  <div
                    key={skill.category}
                    className="p-4 bg-card/30 border border-primary/20 hover:border-primary/50 transition-all font-mono"
                  >
                    <p className="text-accent text-xs mb-3">{`"${skill.category}": [`}</p>
                    <div className="pl-4 space-y-1">
                      {skill.items.map((item, index) => (
                        <p key={item} className="text-foreground/80 text-sm">
                          &quot;{item}&quot;{index < skill.items.length - 1 ? "," : ""}
                        </p>
                      ))}
                    </div>
                    <p className="text-accent text-xs mt-3">{"]"}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pl-0 sm:pl-6 border-l-2 border-primary/30">
              <p className="text-secondary font-mono text-sm mb-4">{t("linksFile")}</p>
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
      </div>
    </section>
  )
}
