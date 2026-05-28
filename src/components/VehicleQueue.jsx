import { Car } from 'lucide-react';
import { DENSITY_LEVELS } from '../utils/trafficConstants';

const LEVEL_COLORS = {
  [DENSITY_LEVELS.LOW]: 'bg-emerald-500/70',
  [DENSITY_LEVELS.MEDIUM]: 'bg-amber-400/80',
  [DENSITY_LEVELS.CRITICAL]: 'bg-rose-500/90',
};

export default function VehicleQueue({ density, level, direction }) {
  const blockCount = Math.max(2, Math.round((density / 100) * 10));
  const isVertical = direction === 'north' || direction === 'south';

  return (
    <div
      className={`flex items-center gap-1 ${
        isVertical ? 'flex-col-reverse' : 'flex-row'
      }`}
      title={`Queue density: ${Math.round(density)}%`}
    >
      <Car className="h-3 w-3 shrink-0 text-slate-500" aria-hidden />
      <div
        className={`flex gap-0.5 ${isVertical ? 'flex-col-reverse' : 'flex-row'}`}
      >
        {Array.from({ length: blockCount }).map((_, i) => (
          <div
            key={`${direction}-block-${i}`}
            className={`vehicle-block h-2 w-3 rounded-sm ${LEVEL_COLORS[level]} ${
              isVertical ? 'w-2 h-3' : ''
            }`}
            style={{ animationDelay: `${i * 0.12}s` }}
          />
        ))}
      </div>
    </div>
  );
}
