'use client'

import { useState } from 'react'
import { DoctorLayout } from '@/components/doctor/DoctorLayout'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Copy, Check, RefreshCw } from 'lucide-react'

export default function InvitePage() {
  const [inviteCode] = useState('HEALTH-ABC123')
  const [copied, setCopied] = useState(false)

  const inviteLink = `${typeof window !== 'undefined' ? window.location.origin : ''}/invite/${inviteCode}`

  const handleCopy = async () => {
    await navigator.clipboard.writeText(inviteLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <DoctorLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Invite Patient</h1>
          <p className="text-muted-foreground">
            Share this link with your patient
          </p>
        </div>

        <Card>
          <CardHeader className="pb-2">
            <h3 className="font-semibold">Invite Link</h3>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Input
                value={inviteLink}
                readOnly
                className="font-mono text-sm"
              />
              <Button
                onClick={handleCopy}
                variant="outline"
                className="cursor-pointer shrink-0"
              >
                {copied ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </Button>
            </div>

            <Button
              variant="ghost"
              className="cursor-pointer w-full"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Generate New Link
            </Button>
          </CardContent>
        </Card>
      </div>
    </DoctorLayout>
  )
}
