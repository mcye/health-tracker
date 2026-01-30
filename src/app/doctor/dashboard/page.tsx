'use client'

import { DoctorLayout } from '@/components/doctor/DoctorLayout'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { ChevronRight } from 'lucide-react'
import Link from 'next/link'

const DEMO_PATIENTS = [
  {
    id: '1',
    name: 'John Doe',
    initials: 'JD',
    lastLog: '2 hours ago',
    status: 'active',
    trend: 'improving',
  },
  {
    id: '2',
    name: 'Jane Smith',
    initials: 'JS',
    lastLog: '1 day ago',
    status: 'active',
    trend: 'stable',
  },
  {
    id: '3',
    name: 'Bob Wilson',
    initials: 'BW',
    lastLog: '3 days ago',
    status: 'inactive',
    trend: 'needs-attention',
  },
]

export default function DoctorDashboard() {
  return (
    <DoctorLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Patients</h1>
          <p className="text-muted-foreground">
            {DEMO_PATIENTS.length} active patients
          </p>
        </div>

        <div className="space-y-3">
          {DEMO_PATIENTS.map((patient) => (
            <Link key={patient.id} href={`/doctor/patient/${patient.id}`}>
              <Card className="cursor-pointer hover:bg-accent/50 transition-colors">
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <Avatar>
                      <AvatarFallback className="bg-primary/10 text-primary">
                        {patient.initials}
                      </AvatarFallback>
                    </Avatar>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium">{patient.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        Last log: {patient.lastLog}
                      </p>
                    </div>

                    <TrendBadge trend={patient.trend} />
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </DoctorLayout>
  )
}

function TrendBadge({ trend }: { trend: string }) {
  const config = {
    improving: { label: 'Improving', variant: 'default' as const },
    stable: { label: 'Stable', variant: 'secondary' as const },
    'needs-attention': { label: 'Attention', variant: 'destructive' as const },
  }[trend] || { label: trend, variant: 'secondary' as const }

  return <Badge variant={config.variant}>{config.label}</Badge>
}
