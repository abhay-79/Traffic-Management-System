import { useCallback, useEffect, useRef, useState } from 'react';
import {
  DENSITY_LEVELS,
  PHASES,
  ROADS,
  TIMING,
  densityFromValue,
  formatTime,
} from '../utils/trafficConstants';

const PHASE_SEQUENCE = [
  { phase: PHASES.NS_GREEN, duration: TIMING.GREEN },
  { phase: PHASES.NS_YELLOW, duration: TIMING.YELLOW },
  { phase: PHASES.EW_GREEN, duration: TIMING.GREEN },
  { phase: PHASES.EW_YELLOW, duration: TIMING.YELLOW },
];

const INITIAL_DENSITY = {
  north: 32,
  south: 28,
  east: 55,
  west: 48,
};

function createLogEntry(message, type = 'system') {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    time: formatTime(),
    message,
    type,
  };
}

export function useTrafficSystem() {
  const [phase, setPhase] = useState(PHASES.NS_GREEN);
  const [countdown, setCountdown] = useState(TIMING.GREEN);
  const [manualOverride, setManualOverride] = useState(false);
  const [emergencyFlash, setEmergencyFlash] = useState(false);
  const [density, setDensity] = useState(INITIAL_DENSITY);
  const [vehiclesProcessed, setVehiclesProcessed] = useState(12847);
  const [eventLog, setEventLog] = useState(() => [
    createLogEntry('Alpha Crossroad control system online', 'system'),
    createLogEntry('Sensor mesh synchronized — 4 lanes active', 'system'),
    createLogEntry('Automated cycle engaged: North-South priority', 'system'),
  ]);

  const phaseIndexRef = useRef(0);
  const countdownRef = useRef(TIMING.GREEN);
  const manualOverrideRef = useRef(false);
  const emergencyFlashRef = useRef(false);
  const tickIntervalRef = useRef(null);
  const densityIntervalRef = useRef(null);
  const vehicleIntervalRef = useRef(null);
  const emergencyTimeoutRef = useRef(null);

  const pushLog = useCallback((message, type = 'system') => {
    setEventLog((prev) => {
      const entry = createLogEntry(message, type);
      return [entry, ...prev].slice(0, 80);
    });
  }, []);

  const syncRefs = useCallback(() => {
    manualOverrideRef.current = manualOverride;
    emergencyFlashRef.current = emergencyFlash;
  }, [manualOverride, emergencyFlash]);

  useEffect(() => {
    syncRefs();
  }, [syncRefs]);

  const advancePhase = useCallback(() => {
    phaseIndexRef.current = (phaseIndexRef.current + 1) % PHASE_SEQUENCE.length;
    const next = PHASE_SEQUENCE[phaseIndexRef.current];
    setPhase(next.phase);
    countdownRef.current = next.duration;
    setCountdown(next.duration);

    const label =
      next.phase === PHASES.NS_GREEN
        ? 'North-South'
        : next.phase === PHASES.EW_GREEN
          ? 'East-West'
          : 'transition';
    if (next.phase === PHASES.NS_GREEN || next.phase === PHASES.EW_GREEN) {
      pushLog(`Cycle switch: ${label} green signal active (${next.duration}s)`, 'system');
    }
  }, [pushLog]);

  useEffect(() => {
    tickIntervalRef.current = setInterval(() => {
      if (manualOverrideRef.current) return;

      countdownRef.current -= 1;
      if (countdownRef.current <= 0) {
        advancePhase();
      } else {
        setCountdown(countdownRef.current);
      }
    }, 1000);

    return () => {
      if (tickIntervalRef.current) clearInterval(tickIntervalRef.current);
    };
  }, [advancePhase]);

  useEffect(() => {
    densityIntervalRef.current = setInterval(() => {
      setDensity((prev) => {
        const next = { ...prev };
        ROADS.forEach((road) => {
          const flowing =
            (phase === PHASES.NS_GREEN && (road === 'north' || road === 'south')) ||
            (phase === PHASES.EW_GREEN && (road === 'east' || road === 'west'));
          const delta = flowing
            ? -Math.random() * 8 - 2
            : Math.random() * 6 + 1;
          next[road] = Math.max(8, Math.min(95, prev[road] + delta));
        });
        return next;
      });
    }, 2200);

    return () => {
      if (densityIntervalRef.current) clearInterval(densityIntervalRef.current);
    };
  }, [phase]);

  useEffect(() => {
    const flowingNS = phase === PHASES.NS_GREEN;
    const flowingEW = phase === PHASES.EW_GREEN;
    if (!flowingNS && !flowingEW) return undefined;

    vehicleIntervalRef.current = setInterval(() => {
      const batch = Math.floor(Math.random() * 4) + 2;
      setVehiclesProcessed((v) => v + batch);
    }, 1800);

    return () => {
      if (vehicleIntervalRef.current) clearInterval(vehicleIntervalRef.current);
    };
  }, [phase]);

  useEffect(() => {
    const checks = Object.entries(density);
    checks.forEach(([road, value]) => {
      const level = densityFromValue(value);
      if (level === DENSITY_LEVELS.CRITICAL && Math.random() > 0.92) {
        const roadLabel = road.charAt(0).toUpperCase() + road.slice(1);
        pushLog(
          `${roadLabel} Lane density critical (${Math.round(value)}%). Adjusting cycle extension`,
          'alert',
        );
      }
    });
  }, [density, pushLog]);

  const triggerEmergency = useCallback(
    (direction) => {
      if (emergencyTimeoutRef.current) clearTimeout(emergencyTimeoutRef.current);

      const isNS = direction === 'ns';
      const label = isNS ? 'North-South' : 'East-West';
      setManualOverride(true);
      manualOverrideRef.current = true;
      setEmergencyFlash(true);
      emergencyFlashRef.current = true;
      pushLog(`Emergency Override activated for ${label}`, 'operator');

      countdownRef.current = TIMING.EMERGENCY_TRANSITION;
      setCountdown(TIMING.EMERGENCY_TRANSITION);

      const flashInterval = setInterval(() => {
        countdownRef.current -= 1;
        setCountdown(Math.max(0, countdownRef.current));
        if (countdownRef.current <= 0) clearInterval(flashInterval);
      }, 1000);

      emergencyTimeoutRef.current = setTimeout(() => {
        setEmergencyFlash(false);
        emergencyFlashRef.current = false;
        const emergencyPhase = isNS ? 'EMERGENCY_NS' : 'EMERGENCY_EW';
        setPhase(emergencyPhase);
        phaseIndexRef.current = isNS ? 0 : 2;
        countdownRef.current = TIMING.GREEN;
        setCountdown(TIMING.GREEN);
        pushLog(`Priority route established: ${label} GREEN`, 'operator');
      }, TIMING.EMERGENCY_TRANSITION * 1000);
    },
    [pushLog],
  );

  const resumeAutomation = useCallback(() => {
    if (emergencyTimeoutRef.current) clearTimeout(emergencyTimeoutRef.current);
    setManualOverride(false);
    manualOverrideRef.current = false;
    setEmergencyFlash(false);
    emergencyFlashRef.current = false;
    phaseIndexRef.current = 0;
    setPhase(PHASES.NS_GREEN);
    countdownRef.current = TIMING.GREEN;
    setCountdown(TIMING.GREEN);
    pushLog('Automation resumed — standard cycle restored', 'operator');
  }, [pushLog]);

  useEffect(() => {
    return () => {
      if (tickIntervalRef.current) clearInterval(tickIntervalRef.current);
      if (densityIntervalRef.current) clearInterval(densityIntervalRef.current);
      if (vehicleIntervalRef.current) clearInterval(vehicleIntervalRef.current);
      if (emergencyTimeoutRef.current) clearTimeout(emergencyTimeoutRef.current);
    };
  }, []);

  const densityLevels = Object.fromEntries(
    Object.entries(density).map(([k, v]) => [k, densityFromValue(v)]),
  );

  return {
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
    pushLog,
  };
}
