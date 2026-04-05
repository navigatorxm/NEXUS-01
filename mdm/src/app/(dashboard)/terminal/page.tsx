import Header from '@/components/layout/header'
import Terminal from '@/components/terminal/terminal'

export default function TerminalPage() {
  return (
    <div className="space-y-6">
      <Header
        title="Terminal"
        description="Execute system commands and diagnostics"
      />
      <Terminal />
    </div>
  )
}
