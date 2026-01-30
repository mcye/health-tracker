'use client'

import { PatientLayout } from '@/components/patient/PatientLayout'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { SymptomTrendChart } from '@/components/shared/SymptomTrendChart'
import { InsightCard } from '@/components/shared/InsightCard'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'

// Demo data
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
    title: 'Sleep affects headaches',
    description: 'Poor sleep quality correlates with 40% more headaches',
  },
  {
    id: '2',
    type: 'trend' as const,
    title: 'Fatigue improving',
    description: 'Your fatigue levels decreased 25% this week',
  },
]

export default function PatientDashboard() {
  return (
    <PatientLayout>
      <div className="space-y-4 lg:space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl lg:text-2xl font-bold">Good morning!</h1>
            <p className="text-sm text-muted-foreground">
              Track your health today
            </p>
          </div>
          <Avatar className="cursor-pointer">
            <AvatarFallback className="bg-primary text-primary-foreground">
              JD
            </AvatarFallback>
          </Avatar>
        </div>

        {/* Quick Stats - Grid on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-muted-foreground">Streak</p>
                  <p className="text-2xl font-bold">7 days</p>
                </div>
                <Badge variant="secondary">Keep it up!</Badge>
              </div>
            </CardContent>
          </Card>
          <Card className="hidden lg:block">
            <CardContent className="p-4">
              <div>
                <p className="text-sm text-muted-foreground">Logs this week</p>
                <p className="text-2xl font-bold">12</p>
              </div>
            </CardContent>
          </Card>
          <Card className="hidden lg:block">
            <CardContent className="p-4">
              <div>
                <p className="text-sm text-muted-foreground">Avg. severity</p>
                <p className="text-2xl font-bold text-primary">1.2</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main content - Two columns on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
          {/* Trend Chart - Takes 2 columns on desktop */}
          <div className="lg:col-span-2">
            <SymptomTrendChart data={DEMO_TREND_DATA} symptoms={DEMO_SYMPTOMS} />
          </div>

          {/* Insights - Side column on desktop */}
          <div>
            <h3 className="font-semibold mb-3">Insights</h3>
            <div className="space-y-2">
              {DEMO_INSIGHTS.map((insight) => (
                <InsightCard key={insight.id} insight={insight} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </PatientLayout>
  )
}
