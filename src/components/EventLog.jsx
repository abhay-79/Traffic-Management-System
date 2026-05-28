import { Terminal } from 'lucide-react';

const TYPE_STYLES = {
  system: 'text-cyan-400',
  operator: 'text-amber-300',
  alert: 'text-rose-400',
};

export default function EventLog({ events }) {
  return (
    <section className="flex h-full min-h-[280px] flex-col rounded-2xl border border-slate-700/60 bg-slate-800/50 backdrop-blur-md">
      <div className="flex items-center gap-2 border-b border-slate-700/60 px-4 py-3">
        <Terminal className="h-4 w-4 text-emerald-400" />
        <h2 className="text-sm font-semibold text-white">Live Event Log</h2>
        <span className="ml-auto rounded bg-slate-900/80 px-2 py-0.5 font-mono text-[10px] text-slate-400">
          {events.length} events
        </span>
      </div>
      <div
        className="flex-1 overflow-y-auto p-3 font-mono text-xs leading-relaxed"
        role="log"
        aria-live="polite"
        aria-relevant="additions"
      >
        {events.map((entry) => (
          <div
            key={entry.id}
            className="border-b border-slate-800/80 py-1.5 last:border-0"
          >
            <span className="text-slate-500">[{entry.time}]</span>{' '}
            <span className={TYPE_STYLES[entry.type] || 'text-slate-300'}>
              {entry.type === 'operator'
                ? 'Operator'
                : entry.type === 'alert'
                  ? 'Alert'
                  : 'System'}
              :
            </span>{' '}
            <span className="text-slate-300">{entry.message}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
