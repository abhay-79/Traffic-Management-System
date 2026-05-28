import { Timer } from 'lucide-react';
import { getSignalColor } from '../utils/trafficConstants';

const COLOR_CLASSES = {
  red: {
    on: 'bg-rose-500 shadow-[0_0_20px_rgba(244,63,94,0.7)]',
    off: 'bg-rose-950/60 border border-rose-900/40',
  },
  yellow: {
    on: 'bg-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.7)]',
    off: 'bg-amber-950/60 border border-amber-900/40',
  },
  green: {
    on: 'bg-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.7)] signal-active',
    off: 'bg-emerald-950/60 border border-emerald-900/40',
  },
};

function SignalBulb({ active, colorKey }) {
  const styles = COLOR_CLASSES[colorKey];
  return (
    <div
      className={`h-5 w-5 rounded-full transition-all duration-300 sm:h-6 sm:w-6 ${
        active ? styles.on : styles.off
      } ${active && colorKey === 'yellow' ? 'signal-yellow' : ''}`}
      aria-hidden
    />
  );
}

export default function TrafficSignal({
  road,
  phase,
  countdown,
  emergencyFlash,
  label,
  orientation = 'vertical',
}) {
  const activeColor = getSignalColor(road, phase, emergencyFlash);
  const showTimer = activeColor === 'green' || activeColor === 'yellow';

  const stackClass =
    orientation === 'horizontal'
      ? 'flex flex-row gap-2'
      : 'flex flex-col gap-2';

  return (
    <div className="flex flex-col items-center gap-2">
      <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-500">
        {label}
      </span>
      <div
        className={`rounded-xl bg-slate-950/80 p-2.5 ring-1 ring-slate-700/80 ${stackClass} ${
          emergencyFlash && (activeColor === 'yellow' || activeColor === 'green')
            ? 'emergency-flash'
            : ''
        }`}
      >
        <SignalBulb active={activeColor === 'red'} colorKey="red" />
        <SignalBulb active={activeColor === 'yellow'} colorKey="yellow" />
        <SignalBulb active={activeColor === 'green'} colorKey="green" />
      </div>
      {showTimer && (
        <div className="flex items-center gap-1 rounded-md bg-slate-900/90 px-2 py-0.5 font-mono text-xs text-emerald-300">
          <Timer className="h-3 w-3" aria-hidden />
          <span>{countdown}s</span>
        </div>
      )}
    </div>
  );
}
