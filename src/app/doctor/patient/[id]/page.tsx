'use client'

import { DoctorLayout } from '@/components/doctor/DoctorLayout'
import { SymptomTrendChart } from '@/components/shared/SymptomTrendChart'
import { InsightCard } from '@/components/shared/InsightCard'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Plus } from 'lucide-react'
import Link from 'next/link'

const DEMO_TREND_DATA = [
  { date: 'Mon', Headache: 1, Fatigue: 2, Anxiety: 1 },
  { date: 'Tue', Headache: 2, Fatigue: 2, Anxiety: 2 },
  { date: 'Wed', Headache: 1, Fatigue: 1, Anxiety: 1 },
  { date: 'Thu', Headache: 0, Fatigue: 1, Anxiety: 0 },
  { date: 'Fri', Headache: 1, Fatigue: 2, Anxiety: 1 },
  { date: 'Sat', Headache: 0, Fatigue: 1, Anxiety: 0 },
  { date: 'Sun', Headache: 0, Fatigue: 0, Anxiety: 0 },
]

const DEMO_SYMPTOMS = [
  { name: 'Headache', color: '#9fe870' },
  { name: 'Fatigue', color: '#6bc73f' },
  { name: 'Anxiety', color: '#3d9a1e' },
]

const DEMO_INSIGHTS = [
  {
    id: '1',
    type: 'correlation' as const,
    title: 'Sleep-Headache correlation',
    description: 'Poor sleep correlates with 40% more headaches',
  },
]

export default function PatientDetailPage() {
  return (
    <DoctorLayout>
      <div className="space-y-6">
        {/* Back button */}
        <Link href="/doctor/dashboard">
          <Button variant="ghost" className="cursor-pointer -ml-2">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        </Link>

        {/* Patient header */}
        <div className="flex items-center gap-4">
          <Avatar className="w-16 h-16">
            <AvatarFallback className="bg-primary/10 text-primary text-xl">
              JD
            </AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-2xl font-bold">John Doe</h1>
            <p className="text-muted-foreground">Patient since Jan 2024</p>
          </div>
        </div>

        {/* Trend chart */}
        <SymptomTrendChart data={DEMO_TREND_DATA} symptoms={DEMO_SYMPTOMS} />

        {/* Insights */}
        <div>
          <h3 className="font-semibold mb-3">Insights</h3>
          <div className="space-y-2">
            {DEMO_INSIGHTS.map((insight) => (
              <InsightCard key={insight.id} insight={insight} />
            ))}
          </div>
        </div>

        {/* Interventions */}
        <Card>
          <CardHeader className="pb-2 flex-row items-center justify-between">
            <h3 className="font-semibold">Interventions</h3>
            <Button size="sm" className="cursor-pointer">
              <Plus className="w-4 h-4 mr-1" />
              Add
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <InterventionItem
                name="Ibuprofen"
                dosage="400mg"
                frequency="As needed"
              />
              <InterventionItem
                name="Vitamin D"
                dosage="1000 IU"
                frequency="Daily"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </DoctorLayout>
  )
}

function InterventionItem({
  name,
  dosage,
  frequency,
}: {
  name: string
  dosage: string
  frequency: string
}) {
  return (
    <div className="flex items-center justify-between py-2 border-b last:border-0">
      <div>
        <p className="font-medium">{name}</p>
        <p className="text-sm text-muted-foreground">
          {dosage} · {frequency}
        </p>
      </div>
    </div>
  )
}
