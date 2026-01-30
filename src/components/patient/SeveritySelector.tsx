'use client'

import { cn } from '@/lib/utils'
import type { SeverityLevel } from '@/types/database'

interface SeveritySelectorProps {
  value: SeverityLevel
  onChange: (value: SeverityLevel) => void
  disabled?: boolean
}

const SEVERITY_OPTIONS: { value: SeverityLevel; label: string }[] = [
  { value: 0, label: 'None' },
  { value: 1, label: 'Mild' },
  { value: 2, label: 'Moderate' },
  { value: 3, label: 'Severe' },
]

export function SeveritySelector({
  value,
  onChange,
  disabled,
}: SeveritySelectorProps) {
  return (
    <div className="flex gap-1">
      {SEVERITY_OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          disabled={disabled}
          onClick={() => onChange(option.value)}
          className={cn(
            'flex-1 py-2 px-2 text-xs font-medium rounded-lg',
            'transition-colors duration-200 cursor-pointer',
            'focus:outline-none focus:ring-2 focus:ring-primary',
            value === option.value
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted hover:bg-accent text-muted-foreground',
            disabled && 'opacity-50 cursor-not-allowed'
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
