import TrafficSignal from './TrafficSignal';
import VehicleQueue from './VehicleQueue';

export default function IntersectionView({
  phase,
  countdown,
  emergencyFlash,
  density,
  densityLevels,
}) {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-slate-700/60 bg-slate-800/50 p-4 backdrop-blur-md sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">Alpha Crossroad</h2>
          <p className="text-xs text-slate-400">4-Way Urban Intersection — Live Feed</p>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span className="text-xs font-medium text-emerald-300">LIVE</span>
        </div>
      </div>

      <div className="relative mx-auto aspect-square max-w-lg">
        {/* Intersection asphalt */}
        <div className="absolute inset-[18%] rounded-lg bg-slate-700/90 shadow-inner ring-1 ring-slate-600/50">
          <div className="absolute left-1/2 top-0 h-full w-8 -translate-x-1/2 bg-slate-600/80">
            <div className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 border-l border-dashed border-amber-300/40" />
          </div>
          <div className="absolute left-0 top-1/2 h-8 w-full -translate-y-1/2 bg-slate-600/80">
            <div className="absolute left-0 top-1/2 h-0.5 w-full -translate-y-1/2 border-t border-dashed border-amber-300/40" />
          </div>
          <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-md bg-slate-800 text-[9px] font-bold uppercase tracking-tighter text-slate-400 ring-1 ring-slate-600">
            Alpha
          </div>
        </div>

        {/* North arm */}
        <div className="absolute left-1/2 top-0 flex w-16 -translate-x-1/2 flex-col items-center gap-2">
          <TrafficSignal
            road="north"
            phase={phase}
            countdown={countdown}
            emergencyFlash={emergencyFlash}
            label="North"
          />
          <div className="flex h-20 w-10 flex-col items-center justify-end rounded-b-md bg-slate-600/60 pb-2">
            <VehicleQueue
              direction="north"
              density={density.north}
              level={densityLevels.north}
            />
          </div>
        </div>

        {/* South arm */}
        <div className="absolute bottom-0 left-1/2 flex w-16 -translate-x-1/2 flex-col-reverse items-center gap-2">
          <div className="flex h-20 w-10 flex-col items-center justify-start rounded-t-md bg-slate-600/60 pt-2">
            <VehicleQueue
              direction="south"
              density={density.south}
              level={densityLevels.south}
            />
          </div>
          <TrafficSignal
            road="south"
            phase={phase}
            countdown={countdown}
            emergencyFlash={emergencyFlash}
            label="South"
          />
        </div>

        {/* West arm */}
        <div className="absolute left-0 top-1/2 flex -translate-y-1/2 flex-row items-center gap-2">
          <TrafficSignal
            road="west"
            phase={phase}
            countdown={countdown}
            emergencyFlash={emergencyFlash}
            label="West"
            orientation="horizontal"
          />
          <div className="flex h-10 w-20 items-center justify-end rounded-r-md bg-slate-600/60 pr-2">
            <VehicleQueue
              direction="west"
              density={density.west}
              level={densityLevels.west}
            />
          </div>
        </div>

        {/* East arm */}
        <div className="absolute right-0 top-1/2 flex -translate-y-1/2 flex-row-reverse items-center gap-2">
          <div className="flex h-10 w-20 items-center justify-start rounded-l-md bg-slate-600/60 pl-2">
            <VehicleQueue
              direction="east"
              density={density.east}
              level={densityLevels.east}
            />
          </div>
          <TrafficSignal
            road="east"
            phase={phase}
            countdown={countdown}
            emergencyFlash={emergencyFlash}
            label="East"
            orientation="horizontal"
          />
        </div>
      </div>

      <p className="mt-4 text-center text-[11px] text-slate-500">
        Opposite-direction pairs share phase · Standard protected intersection protocol
      </p>
    </section>
  );
}
