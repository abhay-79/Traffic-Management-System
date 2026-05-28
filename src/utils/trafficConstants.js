export const ROADS = ['north', 'south', 'east', 'west'];

export const PHASES = {
  NS_GREEN: 'NS_GREEN',
  NS_YELLOW: 'NS_YELLOW',
  EW_GREEN: 'EW_GREEN',
  EW_YELLOW: 'EW_YELLOW',
};

export const TIMING = {
  GREEN: 30,
  YELLOW: 5,
  EMERGENCY_TRANSITION: 3,
};

export const DENSITY_LEVELS = {
  LOW: 'low',
  MEDIUM: 'medium',
  CRITICAL: 'critical',
};

export function getSignalColor(road, phase, isEmergencyFlash) {
  const nsRoads = ['north', 'south'];
  const isNS = nsRoads.includes(road);

  if (isEmergencyFlash) {
    const open =
      phase === PHASES.NS_GREEN ||
      phase === PHASES.NS_YELLOW ||
      (phase === 'EMERGENCY_NS' && isNS) ||
      (phase === 'EMERGENCY_EW' && !isNS);
    if (open) return 'yellow';
    return 'red';
  }

  switch (phase) {
    case PHASES.NS_GREEN:
      return isNS ? 'green' : 'red';
    case PHASES.NS_YELLOW:
      return isNS ? 'yellow' : 'red';
    case PHASES.EW_GREEN:
      return isNS ? 'red' : 'green';
    case PHASES.EW_YELLOW:
      return isNS ? 'red' : 'yellow';
    case 'EMERGENCY_NS':
      return isNS ? 'green' : 'red';
    case 'EMERGENCY_EW':
      return isNS ? 'red' : 'green';
    default:
      return 'red';
  }
}

export function formatTime(date = new Date()) {
  return date.toLocaleTimeString('en-GB', { hour12: false });
}

export function getCongestionLabel(level) {
  switch (level) {
    case DENSITY_LEVELS.CRITICAL:
      return 'Critical';
    case DENSITY_LEVELS.MEDIUM:
      return 'Medium';
    default:
      return 'Low';
  }
}

export function densityFromValue(value) {
  if (value >= 75) return DENSITY_LEVELS.CRITICAL;
  if (value >= 45) return DENSITY_LEVELS.MEDIUM;
  return DENSITY_LEVELS.LOW;
}
