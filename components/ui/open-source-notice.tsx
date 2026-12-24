"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowRight, ChevronDown, X } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { GitHubMark, GitHubRepoCard, GITHUB_REPO } from "@/components/ui/github-repo-card"
import { cn } from "@/lib/utils"

const CLOSED_KEY = "thesisflow:open-source-notice-closed"

/**
 * Announcement in the top bar: the hosted site has closed and the project is
 * open source. A pill in the top bar opens a popover that slides down on the
 * first visit of a session. It sits on top of the page and changes nothing in it.
 */
export function OpenSourceNotice() {
  const [ready, setReady] = useState(false)
  const [open, setOpen] = useState(false)
  // The first, automatic opening must not pull keyboard focus away from the page
  const openedAutomatically = useRef(false)

  useEffect(() => {
    let closedBefore = false
    try {
      closedBefore = window.sessionStorage.getItem(CLOSED_KEY) === "1"
    } catch {}
    setReady(true)
    if (closedBefore) return
    const timer = window.setTimeout(() => {
      openedAutomatically.current = true
      setOpen(true)
    }, 700)
    return () => window.clearTimeout(timer)
  }, [])

  const handleOpenChange = (next: boolean) => {
    openedAutomatically.current = false
    setOpen(next)
    try {
      if (next) window.sessionStorage.removeItem(CLOSED_KEY)
      else window.sessionStorage.setItem(CLOSED_KEY, "1")
    } catch {}
  }

  if (!ready) return null

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-[4.5rem] z-30 flex justify-center px-4 lg:top-6"
      style={{ fontFamily: "IBM Plex Sans, sans-serif" }}
    >
      <Popover open={open} onOpenChange={handleOpenChange}>
        <PopoverTrigger asChild>
          {/* Same glass treatment as the hero's own top-bar button */}
          <Button
            variant="outline"
            className="pointer-events-auto h-auto rounded-sm border-white/40 bg-white/10 px-3 py-2 text-xs font-medium text-white shadow-lg backdrop-blur-md animate-in fade-in slide-in-from-top-4 duration-500 hover:bg-white/20 hover:text-white sm:px-4 sm:py-2.5 sm:text-sm"
          >
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[#FF6B2C]" />
            No longer live
            <span aria-hidden className="text-white/50">
              ·
            </span>
            Now open source
            <ChevronDown
              aria-hidden="true"
              className={cn("transition-transform duration-200", open && "rotate-180")}
            />
          </Button>
        </PopoverTrigger>

        <PopoverContent
          sideOffset={12}
          collisionPadding={16}
          hideWhenDetached
          onOpenAutoFocus={(event) => {
            if (openedAutomatically.current) event.preventDefault()
          }}
          // Stay open while the visitor uses the page (e.g. the cookie banner);
          // it closes with its own button, Escape or the pill.
          onInteractOutside={(event) => event.preventDefault()}
          aria-label="ThesisFlow-AI is no longer live"
          style={{ fontFamily: "IBM Plex Sans, sans-serif" }}
          className="max-h-[var(--radix-popover-content-available-height)] w-[min(calc(100vw-2rem),34rem)] overflow-y-auto rounded-xl border-border/70 bg-card/95 p-5 text-card-foreground shadow-xl backdrop-blur data-[state=open]:duration-300 data-[side=bottom]:slide-in-from-top-6 data-[state=open]:zoom-in-100 data-[state=closed]:zoom-out-100 data-[side=bottom]:slide-out-to-top-4 sm:p-6"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge
                variant="secondary"
                className="border-[#FF6B2C]/20 bg-[#FF6B2C]/10 px-3 py-1 font-normal text-[#FF6B2C] hover:bg-[#FF6B2C]/10"
              >
                No longer live
              </Badge>
              <Badge variant="outline" className="px-3 py-1 font-normal text-muted-foreground">
                Open source
              </Badge>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => handleOpenChange(false)}
              aria-label="Close notice"
              className="-mr-2 h-8 w-8 shrink-0 text-muted-foreground hover:text-foreground"
            >
              <X aria-hidden="true" />
            </Button>
          </div>

          <h2 className="mt-4 text-2xl font-light leading-tight tracking-tight text-foreground">
            Thank you for being part of ThesisFlow-AI.
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            This site is no longer live. Thank you for using it, or for showing interest in it. The
            whole project is now open source, so if you need it, you can run it yourself.
          </p>

          <GitHubRepoCard className="mt-4" />

          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <Button asChild className="rounded-sm bg-[#FF6B2C] text-white shadow-lg hover:bg-[#FF6B2C]/90">
              <a href={GITHUB_REPO.url} target="_blank" rel="noopener noreferrer">
                <GitHubMark />
                View on GitHub
              </a>
            </Button>
            <Button asChild variant="outline" className="rounded-sm">
              <a href={GITHUB_REPO.setupUrl} target="_blank" rel="noopener noreferrer">
                Read the setup guide
                <ArrowRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}
