'use client'

import { PatientLayout } from '@/components/patient/PatientLayout'
import { QuickLogForm } from '@/components/patient/QuickLogForm'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import type { SeverityLevel, SymptomType } from '@/types/database'

// Demo symptom types - will be fetched from Supabase
const DEMO_SYMPTOMS: SymptomType[] = [
  { id: '1', doctor_id: null, name: 'Headache', icon: '🤕', is_default: true, created_at: '' },
  { id: '2', doctor_id: null, name: 'Fatigue', icon: '😴', is_default: true, created_at: '' },
  { id: '3', doctor_id: null, name: 'Anxiety', icon: '😟', is_default: true, created_at: '' },
  { id: '4', doctor_id: null, name: 'Sleep Quality', icon: '💤', is_default: true, created_at: '' },
]

const RECENT_LOGS = [
  { date: 'Yesterday', symptoms: ['Headache (1)', 'Fatigue (2)'] },
  { date: '2 days ago', symptoms: ['Anxiety (1)'] },
  { date: '3 days ago', symptoms: ['Fatigue (1)', 'Sleep Quality (2)'] },
]

export default function PatientLogPage() {
  const handleSubmit = async (logs: Record<string, SeverityLevel>) => {
    // TODO: Save to Supabase
    console.log('Submitting logs:', logs)
    await new Promise((r) => setTimeout(r, 500))
  }

  return (
    <PatientLayout>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
        {/* Main form - 2 columns on desktop */}
        <div className="lg:col-span-2">
          <QuickLogForm
            symptomTypes={DEMO_SYMPTOMS}
            onSubmit={handleSubmit}
          />
        </div>

        {/* Recent logs sidebar - desktop only */}
        <div className="hidden lg:block space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <h3 className="font-semibold">Recent Logs</h3>
            </CardHeader>
            <CardContent className="space-y-4">
              {RECENT_LOGS.map((log) => (
                <div key={log.date} className="border-b last:border-0 pb-3 last:pb-0">
                  <p className="text-sm font-medium">{log.date}</p>
                  <p className="text-xs text-muted-foreground">
                    {log.symptoms.join(', ')}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <h3 className="font-semibold">Tips</h3>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Log your symptoms at the same time each day for more accurate tracking.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </PatientLayout>
  )
}
