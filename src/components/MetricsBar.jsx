import { Activity, Car, Clock, Gauge } from 'lucide-react';
import { DENSITY_LEVELS, ROADS, getCongestionLabel } from '../utils/trafficConstants';

const BAR_COLORS = {
  [DENSITY_LEVELS.LOW]: 'from-emerald-500 to-emerald-600',
  [DENSITY_LEVELS.MEDIUM]: 'from-amber-400 to-amber-500',
  [DENSITY_LEVELS.CRITICAL]: 'from-rose-500 to-rose-600',
};

function DensityBar({ road, value, level }) {
  const label = road.charAt(0).toUpperCase() + road.slice(1);
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-slate-300">{label}</span>
        <span
          className={
            level === DENSITY_LEVELS.CRITICAL
              ? 'text-rose-400'
              : level === DENSITY_LEVELS.MEDIUM
                ? 'text-amber-400'
                : 'text-emerald-400'
          }
        >
          {getCongestionLabel(level)}
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-900/80 ring-1 ring-slate-700/50">
        <div
          className={`h-full rounded-full bg-gradient-to-r transition-all duration-700 ${BAR_COLORS[level]}`}
          style={{ width: `${Math.round(value)}%` }}
        />
      </div>
      <span className="text-[10px] text-slate-500">{Math.round(value)}% capacity</span>
    </div>
  );
}

export default function MetricsBar({
  vehiclesProcessed,
  manualOverride,
  density,
  densityLevels,
}) {
  const statusLabel = manualOverride ? 'Manual Override' : 'Optimal';
  const statusColor = manualOverride
    ? 'text-amber-400 border-amber-500/30 bg-amber-500/10'
    : 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10';

  return (
    <section className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        <article className="rounded-xl border border-slate-700/60 bg-slate-800/50 p-4 backdrop-blur-md">
          <div className="mb-2 flex items-center gap-2 text-slate-400">
            <Car className="h-4 w-4" />
            <span className="text-xs font-medium uppercase tracking-wide">
              Vehicles Today
            </span>
          </div>
          <p className="font-mono text-2xl font-bold text-white tabular-nums">
            {vehiclesProcessed.toLocaleString()}
          </p>
          <p className="mt-1 text-[11px] text-slate-500">Total processed</p>
        </article>

        <article className="rounded-xl border border-slate-700/60 bg-slate-800/50 p-4 backdrop-blur-md">
          <div className="mb-2 flex items-center gap-2 text-slate-400">
            <Clock className="h-4 w-4" />
            <span className="text-xs font-medium uppercase tracking-wide">
              Peak Wait
            </span>
          </div>
          <p className="font-mono text-2xl font-bold text-white">14.2s</p>
          <p className="mt-1 text-[11px] text-slate-500">Average peak wait</p>
        </article>

        <article className="rounded-xl border border-slate-700/60 bg-slate-800/50 p-4 backdrop-blur-md">
          <div className="mb-2 flex items-center gap-2 text-slate-400">
            <Activity className="h-4 w-4" />
            <span className="text-xs font-medium uppercase tracking-wide">
              System Status
            </span>
          </div>
          <p
            className={`inline-flex rounded-lg border px-2.5 py-1 text-sm font-semibold ${statusColor}`}
          >
            {statusLabel}
          </p>
          <p className="mt-2 text-[11px] text-slate-500">Active control mode</p>
        </article>
      </div>

      <article className="rounded-xl border border-slate-700/60 bg-slate-800/50 p-4 backdrop-blur-md">
        <div className="mb-3 flex items-center gap-2">
          <Gauge className="h-4 w-4 text-cyan-400" />
          <h3 className="text-sm font-semibold text-white">Lane Congestion</h3>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {ROADS.map((road) => (
            <DensityBar
              key={road}
              road={road}
              value={density[road]}
              level={densityLevels[road]}
            />
          ))}
        </div>
      </article>
    </section>
  );
}
