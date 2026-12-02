import type { Role } from "@/data/profile";

export type Segment = {
  id: string;
  shortName: string;
  company: string;
  title: string;
  range: string;
  /** length in months, used as the flex weight */
  months: number;
  /** months of gap before this segment */
  gapBefore: number;
  current: boolean;
};

function toMonths([year, month]: [number, number]) {
  return year * 12 + (month - 1);
}

/** End months are inclusive: a role ending in Dec runs up to the start of Jan. */
function endMonths(end: [number, number]) {
  return toMonths(end) + 1;
}

export function buildSegments(
  roles: Role[],
  now: [number, number],
  format: (role: Role) => string,
): Segment[] {
  const ordered = [...roles].sort((a, b) => toMonths(a.start) - toMonths(b.start));
  return ordered.map((role, i) => {
    const start = toMonths(role.start);
    const end = endMonths(role.end ?? now);
    const prevEnd = i > 0 ? endMonths(ordered[i - 1].end ?? now) : start;
    return {
      id: role.id,
      shortName: role.shortName,
      company: role.company,
      title: role.title,
      range: format(role),
      months: Math.max(end - start, 1),
      gapBefore: Math.max(start - prevEnd, 0),
      current: role.end === null,
    };
  });
}
