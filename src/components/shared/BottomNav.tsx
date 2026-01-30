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

export function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t z-50">
      <div className="flex justify-around items-center h-16 max-w-lg mx-auto">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex flex-col items-center gap-1 px-4 py-2',
                'transition-colors cursor-pointer',
                isActive
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
