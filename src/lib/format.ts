// Small text helpers shared by components.

export type Part = { text: string; em?: boolean; mark?: boolean };

/** Splits "a *b* ==c==" into plain, muted (*…*) and accent (==…==) parts. */
export function splitTitle(s: string): Part[] {
  const out: Part[] = [];
  const re = /\*([^*]+)\*|==([^=]+)==/g;
  let last = 0, m: RegExpExecArray | null;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push({ text: s.slice(last, m.index) });
    out.push(m[1] !== undefined ? { text: m[1], em: true } : { text: m[2], mark: true });
    last = re.lastIndex;
  }
  if (last < s.length) out.push({ text: s.slice(last) });
  return out;
}
