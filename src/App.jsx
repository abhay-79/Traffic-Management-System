import ControlPanel from './components/ControlPanel';
import EventLog from './components/EventLog';
import Header from './components/Header';
import IntersectionView from './components/IntersectionView';
import MetricsBar from './components/MetricsBar';
import { useTrafficSystem } from './hooks/useTrafficSystem';

export default function App() {
  const {
    phase,
    countdown,
    manualOverride,
    emergencyFlash,
    density,
    densityLevels,
    vehiclesProcessed,
    eventLog,
    triggerEmergency,
    resumeAutomation,
  } = useTrafficSystem();

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <Header phase={phase} manualOverride={manualOverride} />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <MetricsBar
          vehiclesProcessed={vehiclesProcessed}
          manualOverride={manualOverride}
          density={density}
          densityLevels={densityLevels}
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_320px] xl:grid-cols-[1fr_340px]">
          <IntersectionView
            phase={phase}
            countdown={countdown}
            emergencyFlash={emergencyFlash}
            density={density}
            densityLevels={densityLevels}
          />

          <div className="flex flex-col gap-6">
            <ControlPanel
              manualOverride={manualOverride}
              onEmergencyNS={() => triggerEmergency('ns')}
              onEmergencyEW={() => triggerEmergency('ew')}
              onResume={resumeAutomation}
            />
            <EventLog events={eventLog} />
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-800/80 py-4 text-center text-[11px] text-slate-600">
        Alpha Crossroad Smart Traffic System · Simulated sensor mesh · v1.0
      </footer>
    </div>
  );
}
