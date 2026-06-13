"use client"

import { useState } from "react"
import { useTranslations } from "next-intl"

type ProjectId = "taskflow" | "devhub" | "moodtrack" | "codesnippets"

const projects: {
  id: ProjectId
  name: string
  stack: string[]
  status: string
  lines: string
  github: string
  demo?: string
}[] = [
  {
    id: "taskflow",
    name: "TaskFlow",
    stack: ["Next.js", "TypeScript", "Supabase", "WebSockets"],
    status: "production",
    lines: "~12.4k",
    github: "https://github.com/saferboy",
    demo: "https://demo.com",
  },
  {
    id: "devhub",
    name: "DevHub",
    stack: ["React", "Node.js", "PostgreSQL", "Redis"],
    status: "production",
    lines: "~18.2k",
    github: "https://github.com/saferboy",
    demo: "https://demo.com",
  },
  {
    id: "moodtrack",
    name: "MoodTrack",
    stack: ["Next.js", "Prisma", "Chart.js", "shadcn/ui"],
    status: "beta",
    lines: "~8.7k",
    github: "https://github.com/saferboy",
    demo: "https://demo.com",
  },
  {
    id: "codesnippets",
    name: "CodeSnippets",
    stack: ["React", "TypeScript", "Elasticsearch", "Monaco"],
    status: "development",
    lines: "~6.3k",
    github: "https://github.com/saferboy",
  },
]

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<string | null>(null)
  const t = useTranslations("projects")

  return (
    <section id="projects" className="py-20 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8 font-mono">
            <p className="text-muted-foreground text-sm mb-1">
              <span className="text-primary">safer@portfolio</span>:<span className="text-accent">~</span>${" "}
              {t("command")}
            </p>
            <p className="text-secondary text-xs">{t("total", { count: projects.length })}</p>
          </div>

          <div className="space-y-2 mb-8">
            {projects.map((project) => (
              <button
                key={project.id}
                onClick={() => setSelectedProject(selectedProject === project.id ? null : project.id)}
                className="w-full text-left p-3 hover:bg-primary/5 border border-transparent hover:border-primary/30 transition-all font-mono text-sm group"
              >
                <div className="flex flex-wrap items-center gap-2 sm:gap-4">
                  <span className="text-accent">drwxr-xr-x</span>
                  <span className="text-muted-foreground hidden sm:inline">alex</span>
                  <span className="text-muted-foreground hidden sm:inline">staff</span>
                  <span className="text-muted-foreground">{project.lines}</span>
                  <span
                    className={`${
                      project.status === "production"
                        ? "text-primary"
                        : project.status === "beta"
                          ? "text-secondary"
                          : "text-accent"
                    } group-hover:text-glow-subtle`}
                  >
                    {project.name}/
                  </span>
                </div>
              </button>
            ))}
          </div>

          {selectedProject && (
            <div className="pl-0 sm:pl-6 border-l-2 border-primary/30 mb-8 animate-in fade-in duration-300">
              {(() => {
                const project = projects.find((p) => p.id === selectedProject)
                if (!project) return null
                return (
                  <div className="space-y-4 font-mono text-sm">
                    <p className="text-secondary">$ cat projects/{project.name}/README.md</p>
                    <div className="space-y-3 pl-4">
                      <p className="text-primary text-base font-bold">## {project.name}</p>
                      <p className="text-foreground/90">{t(`descriptions.${project.id}`)}</p>

                      <div>
                        <p className="text-accent mb-2">{t("techStack")}</p>
                        <div className="flex flex-wrap gap-2 pl-4">
                          {project.stack.map((tech) => (
                            <span key={tech} className="text-muted-foreground">
                              - {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <p className="text-accent mb-2">{t("statusLabel")}</p>
                        <p className="text-foreground/80 pl-4">{project.status}</p>
                      </div>

                      <div className="flex flex-wrap gap-4 pt-2">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:text-secondary transition-colors"
                        >
                          {t("viewSource")}
                        </a>
                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary hover:text-secondary transition-colors"
                          >
                            {t("liveDemo")}
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })()}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
