'use client'

import { BottomNav } from '@/components/shared/BottomNav'
import { SideNav } from '@/components/shared/SideNav'

interface PatientLayoutProps {
  children: React.ReactNode
}

export function PatientLayout({ children }: PatientLayoutProps) {
  return (
    <div className="min-h-screen bg-muted/30">
      {/* Desktop: Side navigation */}
      <div className="hidden lg:block">
        <SideNav />
      </div>

      {/* Main content */}
      <main className="pb-20 lg:pb-6 lg:pl-56 px-4 pt-4 lg:pt-6 lg:px-8">
        <div className="max-w-lg lg:max-w-5xl mx-auto">
          {children}
        </div>
      </main>

      {/* Mobile: Bottom navigation */}
      <div className="lg:hidden">
        <BottomNav />
      </div>
    </div>
  )
}
