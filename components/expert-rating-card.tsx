type ExpertRating = { category: string; score: number | string };
type ExpertRatingCardProps = { ratings: ExpertRating[]; fallbackScore?: number };

export default function ExpertRatingCard({ ratings, fallbackScore }: ExpertRatingCardProps) {
  const validRatings = ratings.flatMap(({ category, score }) => {
    const numericScore = Number(score);
    return category.trim() && Number.isFinite(numericScore) && numericScore >= 0 && numericScore <= 10
      ? [{ category, score: numericScore }]
      : [];
  });
  const overall = validRatings.length
    ? validRatings.reduce((total, rating) => total + rating.score, 0) / validRatings.length
    : (fallbackScore !== undefined && Number.isFinite(fallbackScore) && fallbackScore >= 0 && fallbackScore <= 10 ? fallbackScore : null);
  const formattedOverall = overall === null ? null : overall.toFixed(1);

  if (formattedOverall === null) return null;

  return (
    <section className="expert-rating-card" aria-label={`Aevrino Expert Rating: ${formattedOverall} out of 10`}>
      <div className="expert-rating-gauge">
        <svg className="expert-rating-gauge-svg" viewBox="0 0 160 92" aria-hidden="true">
          <path className="expert-rating-gauge-track" d="M12 80 A68 68 0 0 1 148 80" pathLength="100" />
          <path className="expert-rating-gauge-fill" d="M12 80 A68 68 0 0 1 148 80" pathLength="100" strokeDasharray="100" style={{ "--rating-offset": 100 - overall * 10 } as import("react").CSSProperties} />
        </svg>
        <div className="expert-rating-gauge-copy">
          <span>Aevrino Expert Rating</span>
          <strong>{formattedOverall}<small>/10</small></strong>
        </div>
      </div>
    </section>
  );
}
