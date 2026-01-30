'use client'

import { Card, CardContent } from '@/components/ui/card'
import { TrendingUp, TrendingDown, AlertCircle } from 'lucide-react'

interface Insight {
  id: string
  type: 'correlation' | 'trend' | 'alert'
  title: string
  description: string
  value?: number
}

interface InsightCardProps {
  insight: Insight
}

export function InsightCard({ insight }: InsightCardProps) {
  const Icon = {
    correlation: TrendingUp,
    trend: TrendingDown,
    alert: AlertCircle,
  }[insight.type]

  return (
    <Card className="cursor-pointer hover:bg-accent/50 transition-colors">
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <Icon className="w-4 h-4 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-medium text-sm">{insight.title}</h4>
            <p className="text-xs text-muted-foreground mt-1">
              {insight.description}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
