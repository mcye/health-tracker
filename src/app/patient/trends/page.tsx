'use client'

import { PatientLayout } from '@/components/patient/PatientLayout'
import { SymptomTrendChart } from '@/components/shared/SymptomTrendChart'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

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

export default function TrendsPage() {
  return (
    <PatientLayout>
      <div className="space-y-4 lg:space-y-6">
        <h1 className="text-xl lg:text-2xl font-bold">Trends</h1>

        {/* Desktop: Two column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
          {/* Chart section - 2 columns on desktop */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="7d">
              <TabsList className="w-full lg:w-auto">
                <TabsTrigger value="7d" className="flex-1 lg:flex-none lg:px-6">7 Days</TabsTrigger>
                <TabsTrigger value="30d" className="flex-1 lg:flex-none lg:px-6">30 Days</TabsTrigger>
                <TabsTrigger value="90d" className="flex-1 lg:flex-none lg:px-6">90 Days</TabsTrigger>
              </TabsList>

              <TabsContent value="7d" className="mt-4">
                <SymptomTrendChart
                  data={DEMO_TREND_DATA}
                  symptoms={DEMO_SYMPTOMS}
                />
              </TabsContent>

              <TabsContent value="30d" className="mt-4">
                <Card>
                  <CardContent className="p-8 text-center text-muted-foreground">
                    30-day view coming soon
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="90d" className="mt-4">
                <Card>
                  <CardContent className="p-8 text-center text-muted-foreground">
                    90-day view coming soon
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Summary section - side column on desktop */}
          <div className="space-y-4">
            <Card>
              <CardHeader className="pb-2">
                <h3 className="font-semibold">Summary</h3>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 lg:grid-cols-1 gap-4 text-center lg:text-left">
                  <div className="lg:flex lg:justify-between lg:items-center">
                    <p className="text-xs text-muted-foreground lg:text-sm">Good days</p>
                    <p className="text-2xl font-bold text-primary">5</p>
                  </div>
                  <div className="lg:flex lg:justify-between lg:items-center">
                    <p className="text-xs text-muted-foreground lg:text-sm">Moderate</p>
                    <p className="text-2xl font-bold">2</p>
                  </div>
                  <div className="lg:flex lg:justify-between lg:items-center">
                    <p className="text-xs text-muted-foreground lg:text-sm">Severe</p>
                    <p className="text-2xl font-bold">0</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Extra stats for desktop */}
            <Card className="hidden lg:block">
              <CardHeader className="pb-2">
                <h3 className="font-semibold">Top Symptoms</h3>
              </CardHeader>
              <CardContent className="space-y-3">
                {DEMO_SYMPTOMS.map((symptom) => (
                  <div key={symptom.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: symptom.color }}
                      />
                      <span className="text-sm">{symptom.name}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">7 logs</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </PatientLayout>
  )
}
