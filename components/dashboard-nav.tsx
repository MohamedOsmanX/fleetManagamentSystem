import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { LayoutDashboard, Truck, Users, MapPin, BarChart3, Settings, Bell, HelpCircle } from "lucide-react"
import Link from "next/link"

interface DashboardNavProps {
  className?: string
}

export function DashboardNav({ className }: DashboardNavProps) {
  const navItems = [
    {
      title: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
      active: true,
    },
    {
      title: "Fleet",
      href: "/dashboard/fleet",
      icon: Truck,
      badge: "24",
    },
    {
      title: "Drivers",
      href: "/dashboard/drivers",
      icon: Users,
      badge: "18",
    },
    {
      title: "Routes",
      href: "/dashboard/routes",
      icon: MapPin,
    },
    {
      title: "Analytics",
      href: "/dashboard/analytics",
      icon: BarChart3,
    },
    {
      title: "Settings",
      href: "/dashboard/settings",
      icon: Settings,
    },
  ]

  return (
    <nav className={cn("flex flex-col space-y-2", className)}>
      {navItems.map((item) => (
        <Link key={item.href} href={item.href}>
          <Button variant={item.active ? "default" : "ghost"} className="w-full justify-start">
            <item.icon className="mr-2 h-4 w-4" />
            {item.title}
            {item.badge && (
              <Badge variant="secondary" className="ml-auto">
                {item.badge}
              </Badge>
            )}
          </Button>
        </Link>
      ))}

      <div className="pt-4 border-t border-border">
        <Button variant="ghost" className="w-full justify-start">
          <Bell className="mr-2 h-4 w-4" />
          Notifications
          <Badge variant="destructive" className="ml-auto">
            3
          </Badge>
        </Button>
        <Button variant="ghost" className="w-full justify-start">
          <HelpCircle className="mr-2 h-4 w-4" />
          Help & Support
        </Button>
      </div>
    </nav>
  )
}
