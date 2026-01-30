'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { SeveritySelector } from './SeveritySelector'
import { Check, Loader2 } from 'lucide-react'
import type { SeverityLevel, SymptomType } from '@/types/database'

interface QuickLogFormProps {
  symptomTypes: SymptomType[]
  onSubmit: (logs: Record<string, SeverityLevel>) => Promise<void>
  date?: Date
}

export function QuickLogForm({
  symptomTypes,
  onSubmit,
  date = new Date()
}: QuickLogFormProps) {
  const [logs, setLogs] = useState<Record<string, SeverityLevel>>(() => {
    const initial: Record<string, SeverityLevel> = {}
    symptomTypes.forEach((s) => (initial[s.id] = 0))
    return initial
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async () => {
    setLoading(true)
    try {
      await onSubmit(logs)
      setSuccess(true)
      setTimeout(() => setSuccess(false), 2000)
    } finally {
      setLoading(false)
    }
  }

  const formattedDate = date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">How are you feeling?</h2>
          <span className="text-sm text-muted-foreground">{formattedDate}</span>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {symptomTypes.map((symptom) => (
          <div key={symptom.id} className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-lg">{symptom.icon}</span>
              <span className="font-medium text-sm">{symptom.name}</span>
            </div>
            <SeveritySelector
              value={logs[symptom.id]}
              onChange={(v) => setLogs((prev) => ({ ...prev, [symptom.id]: v }))}
              disabled={loading}
            />
          </div>
        ))}

        <Button
          onClick={handleSubmit}
          disabled={loading || success}
          className="w-full cursor-pointer mt-4"
        >
          {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
          {success && <Check className="w-4 h-4 mr-2" />}
          {success ? 'Logged!' : 'Submit Log'}
        </Button>
      </CardContent>
    </Card>
  )
}
