import { Suspense } from 'react'
import { KeyRound } from 'lucide-react'
import NewPasswordForm from '@/components/auth/new-password-form'

export const metadata = {
  title: 'New Password',
  description: 'Set your new password',
}

export default function NewPasswordPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-8">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 mb-2">
            <KeyRound className="h-7 w-7 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">Set New Password</h1>
          <p className="text-muted-foreground">
            Enter your new password below
          </p>
        </div>

        <div className="glass-card glow-border rounded-xl p-6">
          <Suspense fallback={<div className="text-center text-muted-foreground py-8">Loading...</div>}>
            <NewPasswordForm />
          </Suspense>
        </div>
      </div>
    </div>
  )
}
