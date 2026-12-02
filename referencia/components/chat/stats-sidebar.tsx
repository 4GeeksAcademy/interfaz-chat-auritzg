import { cn } from '@/lib/utils'
import type { SessionStats } from './types'

interface StatsSidebarProps {
  stats: SessionStats
  onReset: () => void
}

interface StatCardProps {
  label: string
  value: string
  emphasized?: boolean
}

function StatCard({ label, value, emphasized }: StatCardProps) {
  return (
    <div
      className={cn(
        'rounded-xl border border-border bg-card p-4',
        emphasized && 'border-blue-500/40 bg-blue-500/5',
      )}
    >
      <dt className="text-xs uppercase tracking-wide text-muted-foreground">{label}</dt>
      <dd
        className={cn(
          'mt-1 font-mono tabular-nums text-foreground',
          emphasized ? 'text-3xl font-bold' : 'text-2xl font-medium',
        )}
      >
        {value}
      </dd>
    </div>
  )
}

export function StatsSidebar({ stats, onReset }: StatsSidebarProps) {
  const totalTokens = stats.promptTokens + stats.completionTokens

  return (
    <aside
      aria-labelledby="stats-title"
      className="flex shrink-0 flex-col gap-4 border-t border-border bg-sidebar p-4 md:w-[280px] md:border-l md:border-t-0 md:p-5"
    >
      <h2 id="stats-title" className="text-sm font-semibold text-foreground">
        Session statistics
      </h2>

      <dl className="grid grid-cols-2 gap-3 md:grid-cols-1">
        <StatCard label="Prompt tokens" value={stats.promptTokens.toLocaleString()} />
        <StatCard label="Completion tokens" value={stats.completionTokens.toLocaleString()} />
        <StatCard label="Total tokens" value={totalTokens.toLocaleString()} emphasized />
        <StatCard label="Response time" value={`${stats.responseTimeSeconds.toFixed(2)}s`} />
      </dl>

      <button
        type="button"
        onClick={onReset}
        className="self-start text-xs text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline md:mt-auto"
      >
        Reset statistics
      </button>
    </aside>
  )
}
