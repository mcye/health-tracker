'use client'

import { PatientLayout } from '@/components/patient/PatientLayout'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Check, Clock, Plus } from 'lucide-react'

const DEMO_MEDICATIONS = [
  {
    id: '1',
    name: 'Ibuprofen',
    dosage: '400mg',
    frequency: 'As needed',
    takenToday: true,
  },
  {
    id: '2',
    name: 'Vitamin D',
    dosage: '1000 IU',
    frequency: 'Daily',
    takenToday: false,
  },
]

export default function MedicationsPage() {
  return (
    <PatientLayout>
      <div className="space-y-4 lg:space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-xl lg:text-2xl font-bold">Medications</h1>
          <Button variant="outline" size="sm" className="hidden lg:flex cursor-pointer">
            <Plus className="w-4 h-4 mr-1" />
            Add Medication
          </Button>
        </div>

        {/* Desktop: Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {DEMO_MEDICATIONS.map((med) => (
            <Card key={med.id}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">{med.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {med.dosage} · {med.frequency}
                    </p>
                  </div>
                  {med.takenToday ? (
                    <Badge className="bg-primary/10 text-primary">
                      <Check className="w-3 h-3 mr-1" />
                      Taken
                    </Badge>
                  ) : (
                    <Button size="sm" className="cursor-pointer">
                      <Clock className="w-3 h-3 mr-1" />
                      Log
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </PatientLayout>
  )
}
