import { useEffect, useState } from 'react'
import { profile } from '../data/portfolio'

const { promptPrefix, entries } = profile.terminal

function getInitialReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export default function TerminalWindow() {
  const [reducedMotion] = useState(getInitialReducedMotion)
  const [entryIndex, setEntryIndex] = useState(() => (reducedMotion ? entries.length : 0))
  const [charIndex, setCharIndex] = useState(0)
  const [showOutput, setShowOutput] = useState(reducedMotion)

  const isDone = entryIndex >= entries.length

  useEffect(() => {
    if (reducedMotion || isDone) return

    const current = entries[entryIndex]
    let timer

    if (!showOutput) {
      if (charIndex < current.command.length) {
        timer = window.setTimeout(() => {
          setCharIndex((c) => c + 1)
        }, 42)
      } else {
        timer = window.setTimeout(() => {
          setShowOutput(true)
        }, 180)
      }
    } else {
      timer = window.setTimeout(() => {
        setEntryIndex((idx) => idx + 1)
        setCharIndex(0)
        setShowOutput(false)
      }, 420)
    }

    return () => window.clearTimeout(timer)
  }, [reducedMotion, isDone, entryIndex, charIndex, showOutput])

  return (
    <div
      className="font-terminal w-full overflow-hidden rounded-lg border text-xs sm:text-[13px] leading-relaxed"
      style={{
        backgroundColor: 'var(--terminal-bg)',
        borderColor: 'var(--border-strong)',
        color: 'var(--terminal-text)',
      }}
      aria-label="Jendela terminal profil"
    >
      {/* Window Title Bar */}
      <div
        className="flex items-center justify-between border-b px-3.5 py-2"
        style={{
          backgroundColor: 'var(--terminal-bar)',
          borderColor: 'rgba(243, 246, 241, 0.1)',
        }}
      >
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: 'var(--red)' }} />
          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: 'var(--mustard)' }} />
          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: '#248A5C' }} />
        </div>
        <span className="text-[11px]" style={{ color: 'var(--terminal-muted)' }}>
          bash — fairuz@unmul
        </span>
        <span className="w-8" aria-hidden="true" />
      </div>

      {/* Terminal Body */}
      <div className="space-y-2.5 p-4 sm:p-5 overflow-x-auto">
        {entries.map((entry, idx) => {
          if (idx > entryIndex) return null

          const isCurrent = idx === entryIndex
          const typedCommand = isCurrent
            ? entry.command.slice(0, charIndex)
            : entry.command
          const shouldShowOutput = !isCurrent || showOutput

          return (
            <div key={entry.command} className="space-y-1">
              <div className="flex flex-wrap items-baseline gap-x-2">
                <span className="font-bold select-none" style={{ color: 'var(--mustard)' }}>
                  {promptPrefix}
                </span>
                <span className="break-all">
                  {typedCommand}
                  {isCurrent && !showOutput && (
                    <span className="terminal-cursor ml-0.5" aria-hidden="true" />
                  )}
                </span>
              </div>
              {shouldShowOutput && (
                <p className="pl-0 sm:pl-1" style={{ color: 'var(--terminal-muted)' }}>
                  {entry.output}
                </p>
              )}
            </div>
          )
        })}

        {isDone && (
          <div className="flex items-center gap-2 pt-0.5">
            <span className="font-bold select-none" style={{ color: 'var(--mustard)' }}>
              {promptPrefix}
            </span>
            <span className="terminal-cursor" aria-hidden="true" />
          </div>
        )}
      </div>
    </div>
  )
}
