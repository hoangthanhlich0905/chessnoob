export type Side = 'white' | 'black';

export type BoardTheme = 'sage' | 'wood' | 'slate';

export type AppTheme = 'light' | 'dark';

export type FileChar = 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g' | 'h';
export type RankChar = '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8';
export type Square = `${FileChar}${RankChar}`;

export type ArrowBrush = 'green' | 'red' | 'gold' | 'blue';

export interface ArrowShape {
  from: Square;
  to: Square;
  brush?: ArrowBrush;
}

export interface SquareMark {
  square: Square;
  brush?: ArrowBrush;
}

export type PromotionPiece = 'q' | 'r' | 'b' | 'n';

export interface KnowledgeOrigin {
  trackId: string;
  side?: Side;
  unitId: string;
  lessonId: string;
  conceptLabel: string;
}
