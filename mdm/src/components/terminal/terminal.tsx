'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { Terminal as TerminalIcon, Maximize2, Minimize2, Copy, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface TerminalEntry {
  id: string
  command: string
  output: string
  timestamp: Date
  error?: boolean
}

export default function Terminal() {
  const [entries, setEntries] = useState<TerminalEntry[]>([])
  const [input, setInput] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [history, setHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)

  const terminalRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setEntries([
      {
        id: 'welcome',
        command: '',
        output: `Navigator OS Control Panel - Terminal v1.0.0
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Type 'help' for available commands.`,
        timestamp: new Date(),
      },
    ])
  }, [])

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
    }
  }, [entries])

  const executeCommand = useCallback(async (command: string) => {
    if (!command.trim()) return

    setIsProcessing(true)
    setHistory((prev) => [command, ...prev])
    setHistoryIndex(-1)

    try {
      const res = await fetch('/api/terminal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ command }),
      })

      const data = await res.json()

      if (data.output === '__CLEAR__') {
        setEntries([])
      } else if (data.error) {
        setEntries((prev) => [
          ...prev,
          {
            id: Date.now().toString(),
            command,
            output: data.error,
            timestamp: new Date(),
            error: true,
          },
        ])
      } else {
        setEntries((prev) => [
          ...prev,
          {
            id: Date.now().toString(),
            command,
            output: data.output,
            timestamp: new Date(),
          },
        ])
      }
    } catch {
      setEntries((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          command,
          output: 'Error: Failed to connect to terminal server',
          timestamp: new Date(),
          error: true,
        },
      ])
    } finally {
      setIsProcessing(false)
      setInput('')
    }
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    executeCommand(input)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (historyIndex < history.length - 1) {
        const newIndex = historyIndex + 1
        setHistoryIndex(newIndex)
        setInput(history[newIndex])
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1
        setHistoryIndex(newIndex)
        setInput(history[newIndex])
      } else {
        setHistoryIndex(-1)
        setInput('')
      }
    }
  }

  const clearTerminal = () => {
    setEntries([])
  }

  const copyOutput = () => {
    const text = entries.map((e) => (e.command ? `$ ${e.command}\n${e.output}` : e.output)).join('\n\n')
    navigator.clipboard.writeText(text)
  }

  return (
    <div
      className={cn(
        'flex flex-col bg-[#0a0e17] rounded-xl border border-border/50 overflow-hidden',
        isFullscreen && 'fixed inset-4 z-50'
      )}
    >
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#0d1117] border-b border-border/50">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-destructive/80" />
            <div className="w-3 h-3 rounded-full bg-warning/80" />
            <div className="w-3 h-3 rounded-full bg-success/80" />
          </div>
          <span className="text-xs text-muted-foreground font-mono ml-2">
            nexus-terminal
          </span>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={copyOutput}>
            <Copy className="h-3.5 w-3.5" />
          </Button>
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={clearTerminal}>
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={() => setIsFullscreen(!isFullscreen)}
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" />
            )}
          </Button>
        </div>
      </div>

      <div
        ref={terminalRef}
        className="flex-1 overflow-y-auto p-4 font-mono text-sm min-h-[400px] max-h-[600px]"
        onClick={() => inputRef.current?.focus()}
      >
        {entries.map((entry) => (
          <div key={entry.id} className="mb-3">
            {entry.command && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="text-primary">$</span>
                <span className="text-foreground">{entry.command}</span>
              </div>
            )}
            <pre
              className={cn(
                'whitespace-pre-wrap text-muted-foreground leading-relaxed',
                entry.error && 'text-destructive'
              )}
            >
              {entry.output}
            </pre>
          </div>
        ))}

        {isProcessing && (
          <div className="flex items-center gap-2 text-muted-foreground">
            <span className="text-primary">$</span>
            <span className="animate-pulse">Processing...</span>
          </div>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 px-4 py-3 bg-[#0d1117] border-t border-border/50"
      >
        <span className="text-primary font-mono text-sm">$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent text-foreground font-mono text-sm outline-none placeholder:text-muted-foreground/50"
          placeholder="Type a command..."
          disabled={isProcessing}
          autoFocus
          autoComplete="off"
        />
      </form>
    </div>
  )
}
