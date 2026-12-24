"use client"

import { useEffect, useState } from "react"
import { ArrowUpRight, Check, Copy, GitFork, Scale, Star } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export const GITHUB_REPO = {
  owner: "Kedhareswer",
  name: "thesisflow-ai",
  url: "https://github.com/Kedhareswer/thesisflow-ai",
  setupUrl: "https://github.com/Kedhareswer/thesisflow-ai#-quick-start",
  description:
    "Accelerate your research with intelligent tools for discovery, analysis, collaboration, and project management.",
  license: "MIT",
} as const

// Share of the codebase by language, in GitHub's own language colours
const LANGUAGES = [
  { name: "TypeScript", share: 92.2, color: "#3178c6" },
  { name: "HTML", share: 2.5, color: "#e34c26" },
  { name: "PLpgSQL", share: 2.2, color: "#336790" },
  { name: "JavaScript", share: 2.0, color: "#f1e05a" },
  { name: "Other", share: 1.1, color: "#8b949e" },
]

const CLONE_COMMAND = `git clone ${GITHUB_REPO.url}`

export function GitHubMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}

type RepoStats = { stars: number; forks: number }

const compactNumber = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 })

export function GitHubRepoCard({ className }: { className?: string }) {
  const [stats, setStats] = useState<RepoStats | null>(null)
  const [copied, setCopied] = useState(false)

  // Live star and fork counts. The card reads fine without them if the request fails.
  useEffect(() => {
    const controller = new AbortController()
    fetch(`https://api.github.com/repos/${GITHUB_REPO.owner}/${GITHUB_REPO.name}`, {
      signal: controller.signal,
      headers: { Accept: "application/vnd.github+json" },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.stargazers_count === "number") {
          setStats({ stars: data.stargazers_count, forks: data.forks_count ?? 0 })
        }
      })
      .catch(() => {})
    return () => controller.abort()
  }, [])

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(timer)
  }, [copied])

  const copyCloneCommand = async () => {
    try {
      await navigator.clipboard.writeText(CLONE_COMMAND)
      setCopied(true)
    } catch {
      // Clipboard access can be denied; the command stays selectable.
    }
  }

  return (
    <section
      aria-label="ThesisFlow-AI source code on GitHub"
      className={cn("rounded-lg border border-border/70 bg-muted/40 text-card-foreground", className)}
    >
      <div className="p-4">
        <div className="flex items-center justify-between gap-3">
          <a
            href={GITHUB_REPO.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-w-0 items-center gap-2 rounded-sm text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <GitHubMark className="h-4 w-4 shrink-0 text-foreground" />
            <span className="truncate">
              <span className="text-muted-foreground">{GITHUB_REPO.owner}</span>
              <span className="px-1 text-muted-foreground/60">/</span>
              <span className="font-medium text-foreground underline-offset-4 group-hover:underline">
                {GITHUB_REPO.name}
              </span>
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" />
          </a>
          <Badge variant="outline" className="hidden shrink-0 font-normal text-muted-foreground sm:inline-flex">
            Public
          </Badge>
        </div>

        <p className="mt-2 text-xs leading-5 text-muted-foreground">{GITHUB_REPO.description}</p>

        <div className="mt-3 flex h-1.5 gap-0.5 overflow-hidden rounded-full" aria-hidden="true">
          {LANGUAGES.map((language) => (
            <span
              key={language.name}
              style={{ width: `${language.share}%`, backgroundColor: language.color }}
            />
          ))}
        </div>

        <ul className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
          <li className="flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: LANGUAGES[0].color }}
            />
            <span className="text-foreground">{LANGUAGES[0].name}</span>
            <span className="hidden tabular-nums sm:inline">{LANGUAGES[0].share}%</span>
          </li>
          <li className="flex items-center gap-1.5">
            <Scale className="h-3.5 w-3.5" aria-hidden="true" />
            {GITHUB_REPO.license} license
          </li>
          {stats && (
            <>
              <li className="flex items-center gap-1.5">
                <Star className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="tabular-nums">{compactNumber.format(stats.stars)}</span>
                <span className="sr-only">stars</span>
              </li>
              <li className="flex items-center gap-1.5">
                <GitFork className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="tabular-nums">{compactNumber.format(stats.forks)}</span>
                <span className="sr-only">forks</span>
              </li>
            </>
          )}
        </ul>
      </div>

      <div className="flex items-center gap-2 border-t border-border/70 py-2 pl-4 pr-2">
        {/* Wraps only at the slashes when the card is too narrow for one line */}
        <code className="min-w-0 flex-1 font-mono text-xs leading-5 text-foreground [overflow-wrap:anywhere]">
          <span className="select-none text-[#FF6B2C]" aria-hidden="true">
            ${" "}
          </span>
          git clone https://github.com/
          <wbr />
          {GITHUB_REPO.owner}/
          <wbr />
          {GITHUB_REPO.name}
        </code>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={copyCloneCommand}
          aria-label="Copy clone command"
          title="Copy"
          className="h-8 w-8 shrink-0 text-muted-foreground hover:text-foreground"
        >
          {copied ? <Check className="text-green-600" aria-hidden="true" /> : <Copy aria-hidden="true" />}
          <span className="sr-only" aria-live="polite">
            {copied ? "Copied" : ""}
          </span>
        </Button>
      </div>
    </section>
  )
}
