import {
  ArrowDownUp,
  ArrowLeftRight,
  Play,
  ShieldAlert,
  Sliders,
} from 'lucide-react';

export default function ControlPanel({
  manualOverride,
  onEmergencyNS,
  onEmergencyEW,
  onResume,
}) {
  return (
    <section className="rounded-2xl border border-slate-700/60 bg-slate-800/50 p-4 backdrop-blur-md sm:p-5">
      <div className="mb-4 flex items-center gap-2">
        <Sliders className="h-5 w-5 text-amber-400" aria-hidden />
        <div>
          <h2 className="text-base font-semibold text-white">Manual Override</h2>
          <p className="text-xs text-slate-400">Emergency & VIP priority routing</p>
        </div>
      </div>

      {manualOverride && (
        <div className="mb-4 flex items-start gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2.5">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
          <p className="text-xs leading-relaxed text-amber-100/90">
            Manual override active. Automated cycle paused. Resume when corridor is clear.
          </p>
        </div>
      )}

      <div className="space-y-3">
        <button
          type="button"
          onClick={onEmergencyNS}
          className="group flex w-full items-center gap-3 rounded-xl border border-slate-600/80 bg-slate-900/60 px-4 py-3 text-left transition hover:border-emerald-500/50 hover:bg-emerald-500/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400 transition group-hover:bg-emerald-500/25">
            <ArrowDownUp className="h-5 w-5" />
          </span>
          <span>
            <span className="block text-sm font-semibold text-white">
              Force North–South Green
            </span>
            <span className="block text-xs text-slate-400">
              Ambulance / VIP corridor — N↔S priority
            </span>
          </span>
        </button>

        <button
          type="button"
          onClick={onEmergencyEW}
          className="group flex w-full items-center gap-3 rounded-xl border border-slate-600/80 bg-slate-900/60 px-4 py-3 text-left transition hover:border-cyan-500/50 hover:bg-cyan-500/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-400 transition group-hover:bg-cyan-500/25">
            <ArrowLeftRight className="h-5 w-5" />
          </span>
          <span>
            <span className="block text-sm font-semibold text-white">
              Force East–West Green
            </span>
            <span className="block text-xs text-slate-400">
              Emergency response — E↔W priority
            </span>
          </span>
        </button>

        <button
          type="button"
          onClick={onResume}
          disabled={!manualOverride}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-600 bg-slate-700/50 px-4 py-3 text-sm font-semibold text-white transition enabled:hover:border-slate-500 enabled:hover:bg-slate-600/60 disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
        >
          <Play className="h-4 w-4" />
          Resume Automation
        </button>
      </div>

      <p className="mt-4 text-[11px] leading-relaxed text-slate-500">
        Override triggers a 3s yellow clearance on active approaches, then locks
        priority green. Background timer pauses until resumed.
      </p>
    </section>
  );
}
