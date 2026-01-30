'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Home, PlusCircle, BarChart3, Pill } from 'lucide-react'

const NAV_ITEMS = [
  { href: '/patient/dashboard', icon: Home, label: 'Home' },
  { href: '/patient/log', icon: PlusCircle, label: 'Log' },
  { href: '/patient/trends', icon: BarChart3, label: 'Trends' },
  { href: '/patient/medications', icon: Pill, label: 'Meds' },
]

export function SideNav() {
  const pathname = usePathname()

  return (
    <aside className="fixed left-0 top-0 h-full w-56 bg-card border-r z-50 flex flex-col">
      <div className="p-4 border-b">
        <h1 className="text-lg font-bold text-primary">Health Tracker</h1>
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg',
                'transition-colors cursor-pointer',
                isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
