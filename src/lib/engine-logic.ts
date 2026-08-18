import { EngineState, JourneyStage } from '../types';
import { PRODUCT_TABLE, JOURNEY_ROUTING, STYLES, COLOR_PALETTES, TONES, PERSONAS } from '../constants/engine-data';

/**
 * Deterministically calculates the engine state based on the current time.
 */
export function getEngineState(date: Date): EngineState {
  const militaryHour = date.getHours();
  const dayOfWeek = date.getDay(); // 0 (Sunday) to 6 (Saturday)
  const dateStr = date.toISOString().split('T')[0];
  const dateSeed = `${dateStr}-${militaryHour}`;
  
  // Deterministic seed for variations
  // We use the day of year + hour to ensure rotation over 7 days as requested
  const startOfYear = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - startOfYear.getTime();
  const oneDay = 1000 * 60 * 60 * 24;
  const dayOfYear = Math.floor(diff / oneDay);
  
  const seed = dayOfYear * 24 + militaryHour;

  const journeyStage = JOURNEY_ROUTING[dayOfWeek] as JourneyStage;
  const productFamily = PRODUCT_TABLE.find(p => p.hour === militaryHour) || PRODUCT_TABLE[0];
  
  const variation = {
    style: STYLES[seed % STYLES.length],
    palette: COLOR_PALETTES[seed % COLOR_PALETTES.length],
    tone: TONES[seed % TONES.length],
    persona: PERSONAS[seed % PERSONAS.length]
  };

  const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  return {
    militaryHour,
    dayOfWeek: dayNames[dayOfWeek],
    dateSeed,
    journeyStage,
    productFamily,
    variation
  };
}
