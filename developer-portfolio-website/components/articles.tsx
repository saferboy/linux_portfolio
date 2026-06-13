import { getTranslations } from "next-intl/server"

const articlesMeta = [
  { id: "001", date: "2024-03-15", readTime: "8m", href: "#" },
  { id: "002", date: "2024-02-28", readTime: "6m", href: "#" },
  { id: "003", date: "2024-02-10", readTime: "10m", href: "#" },
  { id: "004", date: "2024-01-22", readTime: "5m", href: "#" },
]

export async function Articles() {
  const t = await getTranslations("articles")
  const items = t.raw("items") as { title: string; excerpt: string }[]

  const articles = articlesMeta.map((meta, i) => ({
    ...meta,
    title: items[i]?.title ?? "",
    excerpt: items[i]?.excerpt ?? "",
  }))

  return (
    <section id="articles" className="py-20 md:py-32 border-y border-primary/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 font-mono">
            <p className="text-muted-foreground text-sm mb-1">
              <span className="text-primary">safer@portfolio</span>:<span className="text-accent">~</span>${" "}
              {t("command")}
            </p>
            <p className="text-secondary text-xs">{t("opening")}</p>
          </div>

          <div className="border border-primary/30 bg-card/20">
            <div className="border-b border-primary/30 px-4 py-2 bg-primary/5">
              <p className="font-mono text-xs text-muted-foreground">
                articles.md [readonly] - {articles.length} entries
              </p>
            </div>

            <div className="p-4 sm:p-6 space-y-6 font-mono text-sm">
              {articles.map((article, index) => (
                <a
                  key={article.id}
                  href={article.href}
                  className="block group hover:bg-primary/5 p-3 sm:p-4 -mx-3 sm:-mx-4 transition-all"
                >
                  <div className="flex items-start gap-3 sm:gap-4 mb-2">
                    <span className="text-muted-foreground text-xs mt-1">{String(index + 1).padStart(2, "0")}</span>
                    <div className="flex-1">
                      <h3 className="text-primary group-hover:text-glow-subtle text-sm sm:text-base mb-2 text-balance">
                        {article.title}
                      </h3>
                      <p className="text-foreground/70 text-xs sm:text-sm leading-relaxed mb-2 text-pretty">
                        {article.excerpt}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                        <span>{article.date}</span>
                        <span>•</span>
                        <span>{t("readTime", { time: article.readTime })}</span>
                      </div>
                    </div>
                  </div>
                </a>
              ))}
            </div>

            <div className="border-t border-primary/30 px-4 py-2 bg-primary/5">
              <p className="font-mono text-xs text-muted-foreground">{t("footer")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
