import { MapPin, Radio } from 'lucide-react';

export default function Header({ phase, manualOverride }) {
  const phaseLabel =
    phase === 'NS_GREEN' || phase === 'EMERGENCY_NS'
      ? 'North–South Flow'
      : phase === 'EW_GREEN' || phase === 'EMERGENCY_EW'
        ? 'East–West Flow'
        : phase === 'NS_YELLOW'
          ? 'N–S Transition'
          : phase === 'EW_YELLOW'
            ? 'E–W Transition'
            : 'Cycle Active';

  return (
    <header className="border-b border-slate-800/80 bg-slate-900/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 ring-1 ring-cyan-500/30">
            <Radio className="h-6 w-6 text-cyan-400" />
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-400/90">
              Smart City Operations
            </p>
            <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
              Traffic Management & Analytics
            </h1>
            <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-400">
              <MapPin className="h-3 w-3" />
              Alpha Crossroad · Municipal Control Center
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-lg border border-slate-700 bg-slate-800/60 px-3 py-1.5 text-xs text-slate-300">
            Phase: <span className="font-semibold text-white">{phaseLabel}</span>
          </span>
          <span
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
              manualOverride
                ? 'border-amber-500/40 bg-amber-500/10 text-amber-300'
                : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
            }`}
          >
            {manualOverride ? 'MANUAL' : 'AUTO'}
          </span>
        </div>
      </div>
    </header>
  );
}
