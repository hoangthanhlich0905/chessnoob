import type { ArrowShape, Side, SquareMark } from './chess.types';

export interface OpeningAlternativeMove {
  san: string;
  note: string;
}

export interface OpeningCommonMistake {
  wrongSan: string;
  whyWrong: string;
  refutationLine: string[];
}

export interface OpeningMoveStep {
  san: string;
  actor: 'user' | 'opponent';
  goal: string;
  thinking: string;
  arrows?: ArrowShape[];
  highlights?: SquareMark[];
  hintText?: string;
  acceptableAlternatives?: OpeningAlternativeMove[];
  commonMistakes?: OpeningCommonMistake[];
}

export type VariationFrequency = 'core' | 'standard' | 'deep';

export interface OpeningVariation {
  id: string;
  title: string;
  frequency: VariationFrequency;
  side: Side;
  startFen?: string;
  moves: OpeningMoveStep[];
  summaryPlan: string;
}

export interface OpeningUnit {
  id: string;
  title: string;
  subtitle: string;
  unlockKey?: string;
  variations: OpeningVariation[];
}

export interface OpeningPack {
  id: string;
  side: Side;
  name: string;
  eco: string;
  tagline: string;
  units: OpeningUnit[];
}

export interface OpeningRegistryEntry {
  id: string;
  side: Side;
  name: string;
  eco: string;
  tagline: string;
  unitCount: number;
  nodeCount: number;
  status: 'ready' | 'upcoming';
  load?: () => Promise<{ default: OpeningPack }>;
}
