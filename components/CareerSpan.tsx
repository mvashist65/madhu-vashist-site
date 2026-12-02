"use client";

import { useState } from "react";
import type { Segment } from "@/lib/segments";

export default function CareerSpan({
  segments,
  startYear,
  endYear,
}: {
  segments: Segment[];
  startYear: number;
  endYear: number;
}) {
  const currentId = segments.find((s) => s.current)?.id ?? segments[segments.length - 1].id;
  const [activeId, setActiveId] = useState(currentId);
  const active = segments.find((s) => s.id === activeId) ?? segments[segments.length - 1];

  return (
    <div className="span">
      <p className="span__readout" aria-live="polite">
        <span className="span__range">{active.range}</span>
        <span className="span__role">
          {active.title}, {active.company}
        </span>
      </p>

      <ol className="span__bar" aria-label={`Career from ${startYear} to ${endYear}, one block per employer`}>
        {segments.map((segment, i) => (
          <li
            key={segment.id}
            className="span__item"
            style={{
              flexGrow: segment.months,
              marginLeft: segment.gapBefore ? `${segment.gapBefore * 0.28}%` : undefined,
              ["--i" as string]: i,
            }}
          >
            <a
              href={`#${segment.id}`}
              className="span__seg"
              data-active={segment.id === activeId}
              onMouseEnter={() => setActiveId(segment.id)}
              onFocus={() => setActiveId(segment.id)}
              aria-label={`${segment.company}, ${segment.range}. Jump to this role.`}
            >
              <span className="span__label" aria-hidden="true">
                {segment.shortName}
              </span>
            </a>
          </li>
        ))}
      </ol>

      <div className="span__axis" aria-hidden="true">
        <span>{startYear}</span>
        <span>{endYear}</span>
      </div>
    </div>
  );
}
