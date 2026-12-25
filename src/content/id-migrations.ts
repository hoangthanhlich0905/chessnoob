/**
 * Content ID Migration Registry.
 * When a major curriculum update renames, splits, or retires a lesson/variation ID,
 * register the mapping here so existing users keep 100% of their Mastery & FSRS history.
 */

export const ID_REDIRECT_MAP: Record<string, string> = {
  // Example for future major updates:
  // 'italian-w-u3-moller': 'italian-w-u4-moller-attack',
};

export const RETIRED_NODE_IDS = new Set<string>([
  // Any removed legacy node IDs go here so they are gracefully ignored in completion % & FSRS
]);

export function resolveCurrentNodeId(nodeId: string): string | null {
  let current = nodeId;
  const visited = new Set<string>();
  while (ID_REDIRECT_MAP[current] && !visited.has(current)) {
    visited.add(current);
    current = ID_REDIRECT_MAP[current];
  }
  if (RETIRED_NODE_IDS.has(current)) return null;
  return current;
}
