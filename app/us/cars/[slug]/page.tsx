import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import SiteFooter from "../../../../components/site-footer";
import SiteHeader from "../../../../components/site-header";
import VehicleGallery from "../../../../components/vehicle-gallery";
import ExpandableReview from "../../../../components/expandable-review";
import { vehicleSlugLookup, vehicleUrlSlug } from "../../../../lib/vehicle-url";

export const instant = false;

type VehicleImage = { url: string; alt_text: string | null };
type ExpertRating = { category: string; score: number | string };
type VehicleTrim = {
  name: string;
  slug: string;
  image_url?: string | null;
  expert_review?: ExpertReview | null;
  msrp: number | string | null;
  powertrain: string | null;
  drivetrain: string | null;
  range_value: number | null;
  specifications: Record<string, string | number> | null;
};
type ExpertReviewSection = { heading: string; content: string; image_url: string | null; score?: number | string | null; sort_order: number };
type FuelEconomyRow = { powertrain: string; combined_mpg: number };
type ExpertReviewEntry = {
  subheading: string;
  content: string;
  image_url: string | null;
  score: number | string | null;
  mpg_rows?: FuelEconomyRow[];
  trim_rows?: Pick<VehicleTrim, "name" | "msrp">[];
};
type ExpertReview = {
  title: string;
  summary: string;
  author: string;
  sections: ExpertReviewSection[];
  chapters?: Record<string, ExpertReviewEntry[]>;
  pros: Array<string | { item?: string }>;
  cons: Array<string | { item?: string }>;
  ratings: ExpertRating[];
  published_at: string | null;
};

const expertReviewChapters = [
  { key: "exterior_design", title: "Exterior Design" },
  { key: "interior_build_quality", title: "Interior and Build Quality" },
  { key: "engine_performance", title: "Engine and Performance" },
  { key: "driving_experience", title: "Driving Experience" },
  { key: "ride_comfort", title: "Ride and Comfort" },
  { key: "fuel_economy", title: "Fuel Economy & Running Costs" },
  { key: "safety_features", title: "Safety Features" },
  { key: "pricing_value", title: "Pricing & Trims" },
  { key: "technology_infotainment", title: "Technology and Infotainment" },
  { key: "final_verdict", title: "Final Verdict" },
] as const;

type Vehicle = {
  slug: string;
  year: number;
  name: string;
  make: { name: string; slug: string };
  model: { name: string; slug: string };
  category: { name: string; slug: string };
  market: string;
  powertrain: string | null;
  drivetrain: string | null;
  starting_msrp: number | string | null;
  currency: string;
  range: { value: number; unit: string } | null;
  image_url: string | null;
  image_alt: string | null;
  images?: VehicleImage[];
  trims?: VehicleTrim[];
  specifications?: Record<string, string | number> | Array<{ name?: string; value?: string | number }>;
  expert_review?: ExpertReview | null;
};
type VehicleApiResponse = { data?: Vehicle };
type PageProps = { params: Promise<{ slug: string }> };

const legacyVehicleSlugs: Record<string, string> = {
  "tesla-model-y-l": "2026-tesla-model-y-l",
};

function canonicalVehicleSlug(slug: string): string {
  return legacyVehicleSlugs[slug] ?? slug;
}

async function getVehicle(slug: string): Promise<Vehicle | null> {
  const apiUrl = process.env.LARAVEL_API_URL ?? "http://127.0.0.1:8000";
  const { lookupSlug, year } = vehicleSlugLookup(slug);
  const yearFirstSlug = year === null ? null : `${year}-${lookupSlug}`;
  const lookupSlugs = [...new Set([slug, yearFirstSlug, lookupSlug].filter((value): value is string => value !== null))];

  try {
    for (const lookup of lookupSlugs) {
      const response = await fetch(`${apiUrl}/api/v1/us/vehicles/${encodeURIComponent(lookup)}`, {
        headers: { Accept: "application/json" },
        cache: "no-store",
      });

      if (!response.ok) continue;

      const payload = (await response.json()) as VehicleApiResponse;
      const vehicle = payload.data ?? null;
      if (vehicle && (year === null || vehicle.year === year)) return vehicle;
    }

    return null;
  } catch {
    return null;
  }
}

function formatPrice(vehicle: Vehicle): string {
  if (vehicle.starting_msrp === null || vehicle.starting_msrp === "") return "Price on request";

  const amount = Number(vehicle.starting_msrp);
  if (!Number.isFinite(amount)) return "Price on request";

  try {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: vehicle.currency, maximumFractionDigits: 0 }).format(amount);
  } catch {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(amount);
  }
}

function formatTrimPrice(price: number | string | null, currency: string): string {
  if (price === null || price === "") return "Price on request";
  const amount = Number(price);
  if (!Number.isFinite(amount)) return "Price on request";

  try {
    return new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(amount);
  } catch {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(amount);
  }
}

function getSpecificationIcon(name: string): string {
  const label = name.toLowerCase();
  if (label.includes("powertrain") || label.includes("fuel")) return "ϟ";
  if (label.includes("range") || label.includes("mpg") || label.includes("efficiency")) return "◉";
  if (label.includes("0–60") || label.includes("0-60") || label.includes("acceleration") || label.includes("speed")) return "◷";
  if (label.includes("battery") || label.includes("charging")) return "▣";
  if (label.includes("horsepower") || label.includes("motor output") || label.includes("torque")) return "♧";
  if (label.includes("drivetrain") || label.includes("drive")) return "⚙";
  return "▣";
}

function getSpecifications(vehicle: Vehicle): Array<{ name: string; value: string }> {
  const baseSpecs = [
    { name: "Powertrain", value: vehicle.powertrain?.replaceAll("-", " ") ?? "Not specified" },
    { name: "Drivetrain", value: vehicle.drivetrain ?? "Not specified" },
    ...(vehicle.range ? [{ name: "Estimated range", value: `${vehicle.range.value} ${vehicle.range.unit}` }] : []),
  ];

  if (!vehicle.specifications) return baseSpecs;

  const savedSpecs = Array.isArray(vehicle.specifications)
    ? vehicle.specifications.flatMap((spec) => spec.name && spec.value !== undefined ? [{ name: spec.name, value: String(spec.value) }] : [])
    : Object.entries(vehicle.specifications).map(([name, value]) => ({ name, value: String(value) }));

  return [...baseSpecs, ...savedSpecs];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const canonicalSlug = canonicalVehicleSlug(slug);
  const vehicle = await getVehicle(canonicalSlug);

  if (!vehicle) return { title: "Vehicle not found | Aevrino" };

  return {
    title: `${vehicle.name} | Aevrino`,
    description: `Explore the ${vehicle.name}: price, ${vehicle.powertrain ?? "powertrain"}, specifications, and vehicle photos on Aevrino.`,
    alternates: { canonical: `https://aevrino.com/us/cars/${encodeURIComponent(vehicleUrlSlug(vehicle.slug, vehicle.year))}` },
  };
}

export default async function VehicleDetailsPage({ params }: PageProps) {
  const { slug } = await params;
  const canonicalSlug = canonicalVehicleSlug(slug);
  if (canonicalSlug !== slug) redirect(`/us/cars/${encodeURIComponent(canonicalSlug)}`);
  const vehicle = await getVehicle(slug);
  if (!vehicle) notFound();
  const canonicalUrlSlug = vehicleUrlSlug(vehicle.slug, vehicle.year);
  if (canonicalUrlSlug !== slug) redirect(`/us/cars/${encodeURIComponent(canonicalUrlSlug)}`);

  const gallery = vehicle.images?.length
    ? vehicle.images.map((image) => ({ src: image.url, alt: image.alt_text ?? `${vehicle.name} vehicle photo` }))
    : vehicle.image_url
      ? [{ src: vehicle.image_url, alt: vehicle.image_alt ?? `${vehicle.name} vehicle photo` }]
      : [];
  const specifications = getSpecifications(vehicle);
  const review = vehicle.expert_review;
  const populatedReviewChapters = expertReviewChapters.flatMap((chapter) => {
    const entries = (review?.chapters?.[chapter.key] ?? []).filter((entry) =>
      entry.content?.trim() || (chapter.key === "fuel_economy" && entry.mpg_rows?.length) ||
      (chapter.key === "pricing_value" && entry.trim_rows?.length)
    );
    if (chapter.key === "pricing_value" && review && vehicle.trims?.length && !entries.some(entry => entry.trim_rows?.length)) {
      const first = entries[0] ?? { subheading: "", content: "", image_url: null, score: null };
      entries[0] = { ...first, trim_rows: vehicle.trims };
    }
    return entries.length ? [{ chapter, entries }] : [];
  });
  const reviewedTrims = vehicle.trims?.filter((trim) => trim.expert_review) ?? [];
    const reviewPros = review?.pros.map((point) => typeof point === "string" ? point : point.item ?? "").filter(Boolean) ?? [];
  const reviewCons = review?.cons.map((point) => typeof point === "string" ? point : point.item ?? "").filter(Boolean) ?? [];

  return (
    <>
      <SiteHeader />
      <main className="vehicle-detail-page" id="top">
        <nav className="vehicle-breadcrumb" aria-label="Breadcrumb">
          <a href="/#top"><span aria-hidden="true">⌂</span> Home</a><span aria-hidden="true">›</span>
          <a href="/#vehicle-types">{vehicle.category.name}</a><span aria-hidden="true">›</span>
          <a href="/#vehicle-types">{vehicle.make.name}</a><span aria-hidden="true">›</span>
          <strong>{vehicle.name}</strong>
        </nav>

        <section className="vehicle-detail-hero" aria-labelledby="vehicle-title">
          {gallery.length ? <VehicleGallery images={gallery} /> : <div className="vehicle-gallery-placeholder">Vehicle photos coming soon</div>}
          <div className="vehicle-summary">
            <h1 id="vehicle-title">{vehicle.name}</h1>
            <p className="vehicle-subtitle">{vehicle.category.name}<span>•</span>{vehicle.powertrain?.replaceAll("-", " ") ?? "Powertrain not specified"}{vehicle.drivetrain ? <><span>•</span>{vehicle.drivetrain}</> : null}</p>
            <div className="vehicle-price-range-row">
              <div className="vehicle-price"><strong>{formatPrice(vehicle)}</strong><span>Starting MSRP</span></div>
              {vehicle.range ? <div className="vehicle-range"><span aria-hidden="true">ϟ</span><div><strong>Up to {vehicle.range.value} {vehicle.range.unit}</strong><small>Estimated range</small></div></div> : null}
            </div>
            <div className="vehicle-primary-actions">
              <a className="vehicle-action-primary" href="/#vehicle-search">Browse local inventory <span aria-hidden="true">→</span></a>
              <a className="vehicle-action-secondary" href="/#vehicle-types">Explore more vehicles</a>
            </div>
          </div>
        </section>

        <section className="vehicle-overview-section dynamic-vehicle-overview" aria-label={`${vehicle.name} overview`}>
          <div className="vehicle-overview-layout">
            <article className="vehicle-review-main">
              {review ? (
                <>
                  <p className="vehicle-review-eyebrow">{review.author}</p>
                  <h2>{review.title}</h2>
                  <p className="vehicle-review-intro">{review.summary}</p>
                </>
              ) : <p className="vehicle-review-unavailable">Expert review content is being prepared.</p>}
              {populatedReviewChapters.length ? (
                <div className="vehicle-review-accordion">
                  {populatedReviewChapters.map(({ chapter, entries }, index) => (
                    <details className="vehicle-review-accordion-item" key={chapter.key} open={index < 2}>
                      <summary>
                        <h3 className="vehicle-review-accordion-heading">{chapter.title}</h3>
                        <span className="vehicle-review-accordion-chevron" aria-hidden="true"><svg viewBox="0 0 16 16" focusable="false"><path d="m4.5 6 3.5 3.5L11.5 6" /></svg></span>
                      </summary>
                      <ul className="vehicle-review-accordion-content">
                        {entries.map((entry, entryIndex) => (
                          <li className="vehicle-review-entry" key={`${chapter.key}-${entryIndex}-${entry.subheading}`}>
                            {entry.content?.trim() ? (
                              <ExpandableReview subheading={entry.subheading} content={entry.content} />
                            ) : entry.subheading ? <strong>{entry.subheading}</strong> : null}
                            {chapter.key === "pricing_value" && entry.trim_rows?.length ? (
                              <table className="vehicle-review-table">
                                <caption className="sr-only">{vehicle.name} — Starting MSRP by trim</caption>
                                <thead>
                                  <tr><th scope="col">Trim</th><th scope="col">Starting MSRP</th></tr>
                                </thead>
                                <tbody>
                                  {entry.trim_rows.map((trim, rowIndex) => (
                                    <tr key={rowIndex}>
                                      <th scope="row">{trim.name}</th>
                                      <td>{formatTrimPrice(trim.msrp, vehicle.currency)}</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            ) : null}
                            {chapter.key === "fuel_economy" && entry.mpg_rows?.length ? (
                              <table className="vehicle-review-table">
                                <caption className="sr-only">{vehicle.name} — {entry.subheading}</caption>
                                <thead>
                                  <tr><th scope="col">Powertrain</th><th scope="col">Combined MPG</th></tr>
                                </thead>
                                <tbody>
                                  {entry.mpg_rows.map((row, rowIndex) => (
                                    <tr key={rowIndex}>
                                      <th scope="row">{row.powertrain}</th>
                                      <td>{row.combined_mpg} MPG</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            ) : null}
                            {entry.image_url ? <img src={entry.image_url} alt={entry.subheading} loading="lazy" /> : null}
                            {entry.score !== null && entry.score !== undefined ? <span className="vehicle-review-section-score">Rating: {Number(entry.score).toFixed(1)}/10</span> : null}
                          </li>
                        ))}
                      </ul>
                    </details>
                  ))}
                </div>
              ) : null}
            </article>
            <aside className="vehicle-review-sidebar" aria-label="Vehicle information">
              <div className="vehicle-info-card">
                <h2>Key Specifications</h2>
                <dl className="vehicle-spec-list">
                  {specifications.map((specification) => (
                    <div className="vehicle-spec-row" key={specification.name}>
                      <dt><span aria-hidden="true">{getSpecificationIcon(specification.name)}</span>{specification.name}</dt><dd>{specification.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </aside>
          </div>
        </section>

        {(reviewPros.length || reviewCons.length) ? (
          <section className="vehicle-pros-cons-section dynamic-pros-cons-full" aria-label="Review pros and cons">
            <h2 className="vehicle-section-title">Pros &amp; Cons</h2>
            <div className="vehicle-pros-cons-grid">
              {reviewPros.length ? <article className="vehicle-pros-cons-card vehicle-pros-card"><h3><span aria-hidden="true">✓</span>Pros</h3><ul>{reviewPros.map((pro, index) => <li key={`${index}-${pro}`}><span aria-hidden="true">✓</span>{pro}</li>)}</ul></article> : null}
              {reviewCons.length ? <article className="vehicle-pros-cons-card vehicle-cons-card"><h3><span aria-hidden="true">×</span>Cons</h3><ul>{reviewCons.map((con, index) => <li key={`${index}-${con}`}><span aria-hidden="true">×</span>{con}</li>)}</ul></article> : null}
            </div>
          </section>
        ) : null}

        {vehicle.trims?.length ? (
          <section className="dynamic-trims-section" id="vehicle-trims" aria-labelledby="vehicle-trims-title">
            <div className="vehicle-trims-panel dynamic-vehicle-trims-panel">
              <div className="vehicle-trims-intro dynamic-trims-intro">
                <span className="vehicle-trims-mark" aria-hidden="true">{vehicle.make.name.slice(0, 1)}</span>
                <h2 id="vehicle-trims-title">Explore {vehicle.model.name.trim()} Trims</h2>
              </div>
              {vehicle.trims.map((trim, index) => {
                const trimImage = trim.image_url ? { src: trim.image_url } : gallery.length ? gallery[index % gallery.length] : null;
                const trimDetail = trim.range_value !== null
                  ? `Up to ${trim.range_value} ${vehicle.range?.unit ?? "mi"}`
                  : trim.powertrain?.replaceAll("-", " ") ?? trim.drivetrain ?? "Trim details";

                return (
                  <article className="vehicle-trim-card dynamic-trim-item" key={trim.slug}>
                    <div className="vehicle-trim-copy">
                      <h3>{trim.name}</h3>
                      <strong>{formatTrimPrice(trim.msrp, vehicle.currency)}</strong>
                      <span><i aria-hidden="true">ⓘ</i>{trimDetail}</span>
                    </div>
                    {trimImage ? <img src={trimImage.src} alt={`Representative ${vehicle.name} image for ${trim.name}`} loading="lazy" /> : null}
                    <span className="vehicle-trim-arrow" aria-hidden="true">→</span>
                  </article>
                );
              })}
            </div>
          </section>
        ) : null}

        {reviewedTrims.length ? (
          <section className="dynamic-trim-reviews" aria-labelledby="vehicle-trim-reviews-title">
            <h2 className="vehicle-section-title" id="vehicle-trim-reviews-title">Trim Expert Reviews</h2>
            <div className="dynamic-trim-reviews-grid">
              {reviewedTrims.map((trim) => {
                const trimReview = trim.expert_review;
                if (!trimReview) return null;
                const trimPros = trimReview.pros.map((point) => typeof point === "string" ? point : point.item ?? "").filter(Boolean);
                const trimCons = trimReview.cons.map((point) => typeof point === "string" ? point : point.item ?? "").filter(Boolean);

                return (
                  <article className="dynamic-trim-review-card" key={trim.slug}>
                    <p className="vehicle-review-eyebrow">{trimReview.author}</p>
                    <h3>{trimReview.title || trim.name}</h3>
                    {trimReview.summary ? <p className="dynamic-trim-review-summary">{trimReview.summary}</p> : null}
                    {trimReview.sections.length ? (
                      <div className="dynamic-trim-review-sections">
                        {trimReview.sections.map((section) => (
                          <article className="dynamic-trim-review-section" key={`${section.sort_order}-${section.heading}`}>
                            {section.image_url ? <img src={section.image_url} alt={section.heading} loading="lazy" /> : null}
                            <div><h4>{section.heading}</h4><p className="vehicle-review-example-label">Example review:</p><ExpandableReview content={section.content} />{section.score !== null && section.score !== undefined ? <span className="vehicle-review-section-score">Rating: {Number(section.score).toFixed(1)}/10</span> : null}</div>
                          </article>
                        ))}
                      </div>
                    ) : null}
                    {trimPros.length || trimCons.length ? (
                      <div className="vehicle-pros-cons-grid dynamic-trim-review-pros-cons">
                        {trimPros.length ? <article className="vehicle-pros-cons-card vehicle-pros-card"><h4>Pros</h4><ul>{trimPros.map((pro, index) => <li key={`${index}-${pro}`}>{pro}</li>)}</ul></article> : null}
                        {trimCons.length ? <article className="vehicle-pros-cons-card vehicle-cons-card"><h4>Cons</h4><ul>{trimCons.map((con, index) => <li key={`${index}-${con}`}>{con}</li>)}</ul></article> : null}
                      </div>
                    ) : null}
                  </article>
                );
              })}
            </div>
          </section>
        ) : null}

        <section className="vehicle-customer-reviews" id="customer-reviews" aria-labelledby="customer-reviews-title">
          <div className="vehicle-customer-reviews-heading">
            <div>
              <h2 id="customer-reviews-title">Customer Reviews</h2>
              <p>Share your experience with the {vehicle.name}.</p>
            </div>
            <a className="vehicle-review-write-link" href="#review-form">Write a Review <span aria-hidden="true">→</span></a>
          </div>

          <div className="vehicle-customer-rating-summary">
            <div className="vehicle-customer-rating-total">
              <strong>—</strong>
              <span aria-hidden="true">☆☆☆☆☆</span>
              <small>0 owner reviews</small>
            </div>
            <div className="vehicle-customer-rating-bars" aria-label="No owner ratings yet">
              {[5, 4, 3, 2, 1].map((stars) => (
                <div className="vehicle-customer-rating-row" key={stars}>
                  <span>{stars} ★</span><i><b /></i><small>0</small>
                </div>
              ))}
            </div>
          </div>

          <div className="vehicle-no-reviews">
            <span aria-hidden="true">☆☆☆☆☆</span>
            <h3>No reviews yet</h3>
            <p>Be the first to share your experience with this vehicle.</p>
          </div>

          <div className="vehicle-review-form-panel" id="review-form" role="group" aria-labelledby="write-review-title">
            <div className="vehicle-review-form-heading">
              <div><h3 id="write-review-title">Write a Review</h3><p>Your review will be checked before it is published.</p></div>
            </div>
            <fieldset className="vehicle-review-rating-picker">
              <legend>Your rating</legend>
              <div className="vehicle-review-star-picker">
                {[1, 2, 3, 4, 5].map((rating) => (
                  <label key={rating}>
                    <input type="radio" name={`vehicle-review-rating-${vehicle.slug}`} value={rating} />
                    <span aria-hidden="true">★</span><span className="vehicle-sr-only">{rating} stars</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="vehicle-review-fields">
              <label htmlFor="review-display-name">Display name<input id="review-display-name" type="text" /></label>
              <label htmlFor="review-email">Email address<input id="review-email" type="email" /></label>
              <label className="vehicle-review-textarea-label" htmlFor="review-text">Your review<textarea id="review-text" placeholder="Share your experience with this vehicle..." /></label>
            </div>
            <label className="vehicle-review-anonymous"><input type="checkbox" />Show my name as a first name and last initial</label>
            <div className="vehicle-review-form-actions"><button type="button">Submit Review <span aria-hidden="true">→</span></button></div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
