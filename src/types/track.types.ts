import type { ExerciseItem } from './exercise.types';

export type TrackStage = 'start-now' | 'intermediate' | 'advanced';

export type RadarAxis =
  | 'opening-white'
  | 'opening-black'
  | 'safety'
  | 'tactics'
  | 'pawns'
  | 'strategy'
  | 'calculation'
  | 'endgames';

export interface LessonNode {
  id: string;
  title: string;
  subtitle: string;
  estimatedMin: number;
  kind: 'lesson' | 'drill' | 'checkpoint' | 'boss';
  summaryTakeaway: string;
  exercises: ExerciseItem[];
}

export interface UnitDefinition {
  id: string;
  title: string;
  subtitle: string;
  unlockKey?: string;
  lessons: LessonNode[];
}

export interface TrackDefinition {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  units: UnitDefinition[];
}

export interface TrackRegistryEntry {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  stage: TrackStage;
  iconName:
    | 'Compass'
    | 'ShieldCheck'
    | 'BookOpen'
    | 'Zap'
    | 'Layers'
    | 'Target'
    | 'Eye'
    | 'Crown'
    | 'Award';
  radarAxis: RadarAxis;
  unitCount: number;
  isMiniTrack?: boolean;
  status: 'ready' | 'upcoming';
  load?: () => Promise<{ default: TrackDefinition }>;
}
