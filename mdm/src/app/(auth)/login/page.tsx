import { Suspense } from 'react'
import { Shield, Activity } from 'lucide-react'
import LoginForm from '@/components/auth/login-form'

export const metadata = {
  title: 'Login',
  description: 'Sign in to the Navigator OS Control Panel',
}

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-background flex">
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 mb-2">
              <Shield className="h-7 w-7 text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">Navigator OS</h1>
            <p className="text-muted-foreground">Control Panel Authentication</p>
          </div>

          <div className="glass-card glow-border rounded-xl p-6">
            <Suspense fallback={<div className="text-center text-muted-foreground py-8">Loading...</div>}>
              <LoginForm />
            </Suspense>
          </div>

          <p className="text-center text-xs text-muted-foreground">
            Restricted access. Authorized personnel only.
          </p>
        </div>
      </div>

      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary/5 via-background to-primary/10 items-center justify-center p-12 border-l border-border/50">
        <div className="max-w-md space-y-6">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold text-foreground">System Management</h2>
            <p className="text-muted-foreground text-lg">
              Monitor and control your entire infrastructure from a single, secure dashboard.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-success/10 flex items-center justify-center">
                <Activity className="h-4 w-4 text-success" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Real-time Monitoring</p>
                <p className="text-xs text-muted-foreground">Live system metrics and agent health</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Shield className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Secure Access</p>
                <p className="text-xs text-muted-foreground">Email-gated authentication with session management</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
