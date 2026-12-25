import type { ArrowShape, KnowledgeOrigin, Side, Square, SquareMark } from './chess.types';

export interface QuizOption {
  id: string;
  label: string;
  detail?: string;
  isCorrect: boolean;
  feedback: string;
}

export interface CardFace {
  heading: string;
  body: string;
  bullets?: string[];
  fen?: string;
  orientation?: Side;
  arrows?: ArrowShape[];
  highlights?: SquareMark[];
}

export interface CandidateArrow {
  san: string;
  from: Square;
  to: Square;
  label: string;
  brush: 'green' | 'blue' | 'gold' | 'red';
  feedback: string;
}

export type ExerciseItem =
  | {
      id: string;
      type: 'opening-learn';
      variationId: string;
      origin: KnowledgeOrigin;
    }
  | {
      id: string;
      type: 'opening-drill';
      variationId: string;
      maxDepth?: number;
      origin: KnowledgeOrigin;
    }
  | {
      id: string;
      type: 'board-quiz';
      fen?: string;
      orientation?: Side;
      arrows?: ArrowShape[];
      highlights?: SquareMark[];
      tag?: string;
      scenario?: string;
      prompt: string;
      options: QuizOption[];
      explanation: string;
      origin: KnowledgeOrigin;
    }
  | {
      id: string;
      type: 'flashcard';
      category: 'theory' | 'opening-white' | 'opening-black';
      front: CardFace;
      back: CardFace;
      origin: KnowledgeOrigin;
    }
  | {
      id: string;
      type: 'board-spotter';
      fen: string;
      orientation?: Side;
      skeletonMode?: boolean;
      targetSquares: Square[];
      prompt: string;
      explanation: string;
      origin: KnowledgeOrigin;
    }
  | {
      id: string;
      type: 'blunder-timer';
      fen: string;
      orientation?: Side;
      candidateSan: string;
      timeLimitSec: number;
      isBlunder: boolean;
      refutationSan?: string;
      explanation: string;
      origin: KnowledgeOrigin;
    }
  | {
      id: string;
      type: 'capture-math';
      fen: string;
      orientation?: Side;
      targetSquare: Square;
      timeLimitSec: number;
      correctAnswer: 'white' | 'black' | 'equal';
      explanation: string;
      origin: KnowledgeOrigin;
    }
  | {
      id: string;
      type: 'compare-moves';
      fen: string;
      orientation?: Side;
      prompt: string;
      candidates: CandidateArrow[];
      bestIndex: number;
      explanation: string;
      origin: KnowledgeOrigin;
    }
  | {
      id: string;
      type: 'real-intuition';
      fen: string;
      orientation?: Side;
      temptingSan: string;
      tacticWorks: boolean;
      correctSan: string;
      explanation: string;
      origin: KnowledgeOrigin;
    }
  | {
      id: string;
      type: 'blind-calc';
      fen: string;
      orientation?: Side;
      lockedBoard: true;
      prompt: string;
      options: QuizOption[];
      replayLine: string[];
      explanation: string;
      origin: KnowledgeOrigin;
    }
  | {
      id: string;
      type: 'tactical-puzzle';
      fen: string;
      orientation?: Side;
      solutionLine: string[];
      motif?: string;
      prompt?: string;
      explanation: string;
      origin: KnowledgeOrigin;
    }
  | {
      id: string;
      type: 'priority-sort';
      mode: 'sort' | 'myth-buster';
      prompt: string;
      subtitle?: string;
      items: string[];
      correctOrder?: number[];
      mythStatements?: Array<{
        statement: string;
        isMyth: boolean;
        truth: string;
      }>;
      explanation: string;
      origin: KnowledgeOrigin;
    }
  | {
      id: string;
      type: 'vision-gym';
      mode: 'coords' | 'square-color' | 'lpdo-radar' | 'knight-path';
      durationSec: number;
      targetScore: number;
      origin: KnowledgeOrigin;
    }
  | {
      id: string;
      type: 'guess-move';
      title: string;
      pgn: string;
      side: Side;
      decisionPlies: Array<{
        ply: number;
        prompt: string;
        explanation: string;
        altMoves?: string[];
      }>;
      origin: KnowledgeOrigin;
    }
  | {
      id: string;
      type: 'live-stockfish';
      fen: string;
      side: Side;
      goal: 'win' | 'draw' | 'survive-6';
      minPlies: number;
      skillLevel: number;
      origin: KnowledgeOrigin;
    };
