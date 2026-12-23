"use client";

import { useState } from "react";

type ExpandableReviewProps = { content: string };

export default function ExpandableReview({ content }: ExpandableReviewProps) {
  const [expanded, setExpanded] = useState(false);
  const words = content.trim().split(/\s+/);
  const canExpand = words.length > 50;
  const visibleContent = expanded || !canExpand ? content : `${words.slice(0, 50).join(" ")}…`;

  return (
    <div className="vehicle-review-content">
      <p>{visibleContent}</p>
      {canExpand ? (
        <button className="vehicle-review-toggle" type="button" onClick={() => setExpanded((current) => !current)} aria-expanded={expanded}>
          {expanded ? "Less" : "More"}
        </button>
      ) : null}
    </div>
  );
}
