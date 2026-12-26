export type Clause = { track: string; percent: number } | { unit: string }
export type UnlockRule = { all?: Clause[]; any?: Clause[] }
