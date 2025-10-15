"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Bot, BrainCircuit, Code, Box, LayoutDashboard, Terminal, TrendingUp, Users, Network } from "lucide-react"

import { cn } from "@/lib/utils"
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
} from "@/components/ui/sidebar"

const menuItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/modules/coding", label: "Coding Modules", icon: Code },
  { href: "/modules/ai", label: "AI Modules", icon: BrainCircuit },
  { href: "/modules/tkj", label: "TKJ Modules", icon: Network },
  { href: "/compiler", label: "Compiler", icon: Terminal },
  { href: "/ai-assistant", label: "AI Assistant", icon: Bot },
  { href: "/model-builder", label: "Model Builder", icon: Box },
  { href: "/progress", label: "Progress", icon: TrendingUp },
  { href: "/community", label: "Community", icon: Users },
]

export function MainNav() {
  const pathname = usePathname()

  return (
    <>
      <SidebarHeader>
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-primary text-primary-foreground">
            <Code className="h-6 w-6" />
          </div>
          <span className="font-headline text-2xl font-semibold text-primary">
            CodeAI
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href}>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={{
                    children: item.label,
                  }}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        {/* Can add footer items here if needed */}
      </SidebarFooter>
    </>
  )
}
