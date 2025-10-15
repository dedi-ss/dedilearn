"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Bot, BrainCircuit, Code, Box, LayoutDashboard, Terminal, TrendingUp, Users, Network } from "lucide-react"

import { cn } from "@/lib/utils"

const menuItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/modules/coding", label: "Coding" },
  { href: "/modules/ai", label: "AI" },
  { href: "/modules/tkj", label: "TKJ" },
  { href: "/compiler", label: "Compiler" },
  { href: "/ai-assistant", label: "AI Assistant" },
  { href: "/model-builder", label: "Model Builder" },
  { href: "/progress", label: "Progress" },
  { href: "/community", label: "Community" },
]

export function MainNav() {
  const pathname = usePathname()

  return (
    <>
      {menuItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            "text-muted-foreground transition-colors hover:text-foreground",
            pathname === item.href && "text-foreground"
          )}
        >
          {item.label}
        </Link>
      ))}
    </>
  )
}
