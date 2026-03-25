"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { PenLine, MessageSquare, Search, RefreshCcw, Quote, Database, ShieldCheck, Plus, Lightbulb, ArrowUpRight, Calendar, Users, User, Settings, LogOut, Crown, Home, Sparkles, Menu, X } from "lucide-react"
import { useSupabaseAuth } from "@/components/supabase-auth-provider"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu"
import { useUserPlan } from "@/hooks/use-user-plan"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

type SidebarProps = {
  collapsed: boolean
  onToggle: () => void
}

// External destination for QuantumPDF ChatApp
const QUANTUM_PDF_URL = (process.env.NEXT_PUBLIC_QUANTUM_PDF_URL as string) || "https://quantumn-pdf-chatapp.netlify.app/"

// Lazy load the notifications modal to avoid heavy initial render
const NotificationsModal = React.lazy(() => import("@/components/ui/notifications-modal"))

const navItems = [
  { label: "Thesis Flow", href: "/", id: "home", icon: Home },
  { label: "Explorer", href: "/explorer", id: "explorer", icon: Lightbulb },
  { label: "AI Writer", href: "/writer", id: "ai-writer", icon: PenLine },
  { label: "Chat with PDF", href: "/chat-pdf", id: "chat-pdf", icon: MessageSquare, external: true, externalHref: QUANTUM_PDF_URL },
  { label: "Find Topics", href: "/topics", id: "find-topics", icon: Search },
  { label: "Planner", href: "/planner", id: "planner", icon: Calendar },
  { label: "Collaborate", href: "/collaborate", id: "collaborate", icon: Users },
  { label: "Paraphraser", href: "/paraphraser", id: "paraphraser", icon: RefreshCcw },
  { label: "Citation Generator", href: "/citations", id: "citations", icon: Quote },
  { label: "Extract Data", href: "/extract", id: "extract", icon: Database },
  { label: "AI Detector", href: "/ai-detector", id: "ai-detector", icon: ShieldCheck },
]

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const pathname = usePathname()
  const { user, isLoading, signOut } = useSupabaseAuth()
  const { getPlanType, tokenStatus, isProOrHigher } = useUserPlan()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  // Detect mobile screen size
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  // Simple avatar used in profile dropdown
  const SimpleAvatar = ({ size = "sm" }: { size?: "sm" | "md" }) => {
    const getInitials = () => {
      if (user?.user_metadata?.display_name) {
        return user.user_metadata.display_name[0].toUpperCase()
      }
      if (user?.email) {
        return user.email[0].toUpperCase()
      }
      return "U"
    }

    const sizeClass = size === "sm" ? "h-8 w-8 text-sm" : "h-10 w-10 text-base"

    const avatarUrl = user?.user_metadata?.avatar_url
    if (avatarUrl) {
      return (
        <img
          src={`${avatarUrl}?v=${Date.now()}`}
          alt="Profile"
          className={`${sizeClass} rounded-full object-cover`}
        />
      )
    }

    return (
      <div
        className={`${sizeClass} bg-gradient-to-br from-blue-500 to-purple-600 text-white font-semibold rounded-full flex items-center justify-center`}
      >
        {getInitials()}
      </div>
    )
  }

  // Sidebar content component (reusable for both desktop and mobile)
  const SidebarContent = () => (
    <>
      {/* Header row with brand + toggle */}
      <div className="flex items-center gap-2 px-3 py-3">
        {!collapsed && <span className="text-sm font-semibold text-gray-900">ThesisFlow-AI</span>}
        <button
          aria-label="Toggle sidebar"
          onClick={onToggle}
          className="ml-auto inline-flex h-7 w-7 items-center justify-center rounded-md border border-gray-200 text-gray-600 hover:bg-gray-50 lg:flex hidden"
          title={collapsed ? "Expand" : "Collapse"}
        >
          {/* Chevron */}
          <svg
            className={`h-4 w-4 transition-transform ${collapsed ? "" : "rotate-180"}`}
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 111.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
          </svg>
        </button>
      </div>

      {/* Scrollable content area */}
      <div className="flex-1 overflow-y-auto">
        {/* Nav */}
        <nav className="px-1">
          <TooltipProvider>
            {navItems.map((item) => {
              const active = pathname === item.href
              const Icon = item.icon
              const content = (
                <div
                  className={`relative mx-2 my-0.5 flex items-center rounded-md py-2 text-sm transition-colors ${
                    active ? "text-orange-600 bg-orange-50" : "text-gray-700 hover:bg-gray-50"
                  } ${collapsed ? "justify-center" : "gap-3 px-2"}`}
                >
                  {/* Left rail only when expanded */}
                  {!collapsed && (
                    <span
                      className={`absolute left-0 top-1/2 -translate-y-1/2 h-5 rounded-sm ${active ? "w-1 bg-orange-500" : "w-0"}`}
                    />
                  )}
                  {/* Icon */}
                  <Icon className={`h-4 w-4 ${active ? "text-orange-600" : "text-gray-500"}`} />
                  {/* Label + external arrow for Chat with PDF */}
                  {!collapsed && (
                    <span className="flex items-center gap-1">
                      {item.label}
                      {item.id === "chat-pdf" && (
                        <ArrowUpRight className="h-3.5 w-3.5 text-gray-400" aria-hidden="true" />
                      )}
                    </span>
                  )}
                </div>
              )

              const linkElement = (item as any).external && (item as any).externalHref && item.id === "chat-pdf" ? (
                <a
                  key={item.id}
                  href={(item as any).externalHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                  title={`${item.label} – opens in new tab`}
                  aria-label={`${item.label} (external)`}
                >
                  {content}
                </a>
              ) : (
                <Link key={item.id} href={item.href} className="block" title={item.label} aria-label={item.label}>
                  {content}
                </Link>
              )

              // Wrap with tooltip only when collapsed on desktop
              if (collapsed && !isMobile) {
                return (
                  <Tooltip key={item.id}>
                    <TooltipTrigger asChild>
                      {linkElement}
                    </TooltipTrigger>
                    <TooltipContent side="right">
                      {item.label}
                    </TooltipContent>
                  </Tooltip>
                )
              }

              return linkElement
            })}
          </TooltipProvider>
        </nav>

        {/* Bottom card - show only when not collapsed AND unauthenticated */}
        {!collapsed && !isLoading && !user && (
          <div className="mt-4 px-3 pb-6">
            <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-3">
              <div className="mb-2 flex items-center gap-2 text-sm text-yellow-800">
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                <span>Tip: Save tasks to reuse later.</span>
              </div>
              <div className="flex gap-2">
                <Link href="/login" className="flex-1 rounded-md border border-gray-200 bg-white px-2 py-1.5 text-center text-xs font-medium text-gray-700 hover:bg-gray-50">Login</Link>
                <Link href="/signup" className="flex-1 rounded-md bg-orange-500 px-2 py-1.5 text-center text-xs font-medium text-white hover:bg-orange-600">Sign up</Link>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Authenticated footer: Notification bell + Profile menu */}
      {user && !isLoading && (
        <div className="border-t bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/70 px-2 py-3">
          <div className={!collapsed ? "flex items-center justify-between gap-2" : "flex flex-col items-center gap-2"}>
            <React.Suspense fallback={<Button variant="ghost" size="icon" disabled><div className="h-5 w-5" /></Button>}>
              <NotificationsModal />
            </React.Suspense>

            {/* Always-visible token chip (monthly-only) */}
            {tokenStatus && (
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className={`flex items-center gap-1 rounded-full border bg-white px-2 h-7 text-xs ${collapsed ? 'mt-1' : ''}`}>
                      <Sparkles className="h-3.5 w-3.5 text-[#FF6B2C]" />
                      <span className="tabular-nums">{tokenStatus.monthlyRemaining}</span>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent>
                    Monthly: {tokenStatus.monthlyUsed}/{tokenStatus.monthlyLimit}
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            )}

            <DropdownMenu
              trigger={
                <Button variant="ghost" className="relative h-10 w-10 rounded-full p-0 hover:bg-gray-100">
                  <SimpleAvatar size="sm" />
                </Button>
              }
              className="w-56 right-0"
              side="top"
              align="end"
              sideOffset={8}
            >
              <div className="flex items-center justify-start gap-3 p-3 border-b">
                <SimpleAvatar size="md" />
                <div className="flex flex-col space-y-1 leading-none">
                  <p className="font-medium text-sm">
                    {user.user_metadata?.full_name || user.user_metadata?.display_name || user.user_metadata?.name || (user.email ? user.email.split("@")[0] : "User")}
                  </p>
                  <p className="w-[180px] truncate text-xs text-gray-600">{user.email}</p>
                </div>
              </div>
              {/* Plan + Usage card */}
              <div className="p-3 border-b">
                <div className="rounded-md border bg-muted/30 p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-semibold">
                      {getPlanType() === 'pro' ? 'Pro Plan' : 'Free Plan'}
                    </span>
                    <span className="inline-flex items-center text-xs text-muted-foreground">
                      <Sparkles className="h-3 w-3 mr-1 text-[#FF6B2C]" />
                      {tokenStatus ? `${tokenStatus.monthlyRemaining} left` : '—'}
                    </span>
                  </div>
                  {tokenStatus && (
                    <div className="text-[11px] text-muted-foreground">
                      Monthly: {tokenStatus.monthlyUsed}/{tokenStatus.monthlyLimit}
                    </div>
                  )}
                  <div className="mt-2">
                    <Link href="/plan">
                      <Button variant="outline" size="sm" className="w-full h-7 text-xs">
                        {isProOrHigher() ? 'Manage Plan' : 'Upgrade Plan'}
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
              <DropdownMenuItem>
                <Link href="/profile" className="flex items-center w-full">
                  <User className="mr-2 h-4 w-4" />
                  Profile
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Link href="/settings" className="flex items-center w-full">
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Link href="/plan" className="flex items-center w-full">
                  <Crown className="mr-2 h-4 w-4" />
                  Plan
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="cursor-pointer text-red-600 focus:text-red-600"
                onClick={() => signOut()}
              >
                <LogOut className="mr-2 h-4 w-4" />
                Log out
              </DropdownMenuItem>
            </DropdownMenu>
          </div>
        </div>
      )}
    </>
  )

  return (
    <>
      {/* Mobile hamburger button - fixed position */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="fixed top-4 left-4 z-50 lg:hidden h-10 w-10 bg-white border border-gray-200 shadow-sm hover:bg-gray-50"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="p-0 w-64">
          <aside className="h-full flex flex-col bg-white">
            <SidebarContent />
          </aside>
        </SheetContent>
      </Sheet>

      {/* Desktop sidebar - hidden on mobile */}
      <aside
        className={`hidden lg:flex sticky top-0 h-screen border-r border-gray-200 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/70 transition-all duration-300 flex-col ${
          collapsed ? "w-16" : "w-64"
        }`}
      >
        <SidebarContent />
      </aside>
    </>
  )
}
