"use client";

import { useState } from "react";

type ExpandableReviewProps = { content: string; subheading?: string };

export default function ExpandableReview({ content, subheading }: ExpandableReviewProps) {
  const label = subheading?.trim().replace(/[:：]+$/, "").trim();
  const [expanded, setExpanded] = useState(false);
  const words = content.trim().split(/\s+/);
  const canExpand = words.length > 50;
  const visibleContent = expanded || !canExpand ? content : `${words.slice(0, 50).join(" ")}…`;

  return (
    <div className="vehicle-review-content">
      <p>{label && <strong>{label}: </strong>}{visibleContent}</p>
      {canExpand ? (
        <button className="vehicle-review-toggle" type="button" onClick={() => setExpanded((current) => !current)} aria-expanded={expanded}>
          {expanded ? "Less" : "More"}
        </button>
      ) : null}
    </div>
  );
}
