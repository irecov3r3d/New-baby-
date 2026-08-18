/**
 * Types for the New Life Digital Product Engine
 */

export type JourneyStage = 'THE BEGINNING' | 'THE JOURNEY' | 'THE GATHERING' | 'THE PREPARATION' | 'THE ARRIVAL' | 'THE FAMILY' | 'THE LEGACY';

export interface ProductFamily {
  hour: number;
  title: string;
  description: string;
}

export interface ColorPalette {
  name: string;
  colors: string[]; // HEX values
}

export interface DesignVariation {
  style: string;
  palette: ColorPalette;
  tone: string;
  persona: string;
}

export interface ProductPackage {
  title: string;
  hook: string;
  description: string;
  whatsIncluded: string[];
  designBrief: {
    style: string;
    palette: ColorPalette;
    typography: string;
    motifs: string;
  };
  customizationGuide: string;
  sampleContent: string;
  techSpecs: {
    formats: string;
    resolution: string;
    dimensions: string;
  };
  pricing: {
    suggestedPrice: string;
    classification: string;
    upsells: string[];
  };
  marketplace: {
    seoTitle: string;
    keywords: string[];
    categories: Record<string, string>;
  };
  mockups: string[];
  validationHook: string;
  nextHourBridge: string;
}

export interface EngineState {
  militaryHour: number;
  dayOfWeek: string;
  dateSeed: string;
  journeyStage: JourneyStage;
  productFamily: ProductFamily;
  variation: DesignVariation;
}
