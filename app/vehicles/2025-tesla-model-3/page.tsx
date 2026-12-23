import type { Metadata } from "next";

export const instant = false;
import SiteFooter from "../../../components/site-footer";
import SiteHeader from "../../../components/site-header";
import VehicleGallery from "../../../components/vehicle-gallery";

export const metadata: Metadata = {
  title: "2025 Tesla Model 3 | Aevrino",
  description: "Explore the 2025 Tesla Model 3, view local inventory, compare trims, and review key vehicle details on Aevrino.",
};

const reviewHighlights = [
  { title: "Exterior Design", text: "A clean, minimalist look with a sleek profile, updated LED lights, and improved aerodynamics for better range and efficiency.", alt: "Illustrative close-up of a white electric sedan's front lighting", position: "0% 25%" },
  { title: "Interior & Cabin Quality", text: "A modern, clutter-free cabin with a wide touchscreen, premium materials, and a refined, tech-focused layout.", alt: "Illustrative view of an electric sedan dashboard and center touchscreen", position: "100% 25%" },
  { title: "Seats & Comfort", text: "Supportive seating, generous rear legroom, and a quiet cabin make longer journeys more comfortable.", alt: "Illustrative view of light-colored electric sedan seats and panoramic roof", position: "0% 75%" },
  { title: "Driving Experience", text: "Quick, smooth, and composed. The Model 3 delivers strong acceleration, precise handling, and a comfortable ride in city and highway conditions.", alt: "Illustrative white electric sedan driving on a scenic road", position: "100% 75%" },
];

const keySpecifications = [
  { icon: "ϟ", label: "Powertrain", value: "Electric (EV)" },
  { icon: "◉", label: "Range (EPA)", value: "Up to 363 mi" },
  { icon: "◉", label: "0 – 60 mph", value: "3.1 – 5.8 sec" },
  { icon: "▣", label: "Battery", value: "Up to 82 kWh" },
  { icon: "♧", label: "Horsepower", value: "283 – 510 hp" },
  { icon: "⚙", label: "Drivetrain", value: "RWD / AWD" },
];

const vehiclePros = [
  "Excellent real-world range",
  "Strong acceleration & handling",
  "Modern, high-tech interior",
  "Access to the Tesla Supercharger network",
  "Low running and maintenance costs",
];

const vehicleCons = [
  "Higher insurance costs",
  "Minimal physical buttons",
  "Ride can feel firm on rough roads",
  "Repairs can be expensive",
  "Rear visibility is limited",
];

const reviewHighlightsMetrics = [
  { icon: "♧", label: "Real-World Range", value: "310 – 340 mi" },
  { icon: "◉", label: "0 – 60 mph", value: "3.1 – 5.8 sec" },
  { icon: "ϟ", label: "Motor Output", value: "283 – 510 hp" },
  { icon: "▣", label: "Fast Charging", value: "15 – 30 min", note: "(10–80%, up to 250 kW)" },
];

const vehicleBenefits = [
  { icon: "tech" as const, title: "Technology & Features", description: "15-inch display, OTA updates, Autopilot and more." },
  { icon: "safety" as const, title: "Safety & Reliability", description: "NHTSA 5-Star Rating and advanced safety features." },
  { icon: "cost" as const, title: "Ownership Costs", description: "~$0.05 – $0.15 / mi for electricity, plus about $400 / year maintenance." },
  { icon: "charging" as const, title: "Charging", description: "Home: ~8–10 hours. DC Fast: ~15–30 min (up to 250 kW)." },
];

const vehicleVideos = [
  { title: "2025 Tesla Model 3 Review – Better Than Ever?", duration: "12:34", details: "1.2M views · 4 months ago", search: "2025 Tesla Model 3 review better than ever", scene: "review" as const },
  { title: "Tesla Model 3 – Interior, Tech & New Features (2025)", duration: "08:21", details: "430K views · 3 months ago", search: "2025 Tesla Model 3 interior tech new features", scene: "interior" as const },
  { title: "Tesla Model 3 Real-World Range Test (Highway & City)", duration: "10:18", details: "673K views · 3 months ago", search: "Tesla Model 3 real world range test highway city", scene: "range" as const },
  { title: "Tesla Model 3 vs BMW i4 – Which EV Should You Buy?", duration: "14:06", details: "398K views · 2 months ago", search: "Tesla Model 3 vs BMW i4 comparison", scene: "compare" as const },
];

const vehicleTrims = [
  { name: "Model 3 RWD", price: "$42,490", range: "Up to 272 mi", image: "/category-evs.webp", position: "center 52%" },
  { name: "Model 3 Long Range", price: "$49,490", range: "Up to 363 mi", image: "/review-model3.webp", position: "center 55%" },
  { name: "Model 3 Performance", price: "$55,990", range: "Up to 341 mi", image: "/aevrino-hero.png", position: "72% 56%" },
];

const similarVehicles = [
  { name: "2025 Hyundai IONIQ 6", price: "$42,450", rating: "4.6", reviews: "1,752", image: "/category-evs.webp", position: "center 52%" },
  { name: "2025 BMW i4", price: "$52,200", rating: "4.6", reviews: "1,389", image: "/review-model3.webp", position: "center 54%" },
  { name: "2025 Polestar 2", price: "$49,900", rating: "4.5", reviews: "921", image: "/category-cars.webp", position: "center 52%" },
  { name: "2025 Ford Mustang Mach-E", price: "$39,995", rating: "4.5", reviews: "2,308", image: "/category-hybrids.webp", position: "center 53%" },
  { name: "2025 Chevrolet Equinox EV", price: "$34,995", rating: "4.5", reviews: "1,964", image: "/review-crv.webp", position: "center 54%" },
];

type VehicleBenefitIconName = "tech" | "safety" | "cost" | "charging";

function VehicleBenefitIcon({ name }: { name: VehicleBenefitIconName }) {
  if (name === "tech") return <svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3.5" y="4" width="17" height="13" rx="2" /><path d="M8 20h8m-4-3v3M7 8h7" /></svg>;
  if (name === "safety") return <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m12 2.8 8 3.3v5.2c0 5-3.2 8.1-8 10.4-4.8-2.3-8-5.4-8-10.4V6.1Z" /><path d="m8.5 11.8 2.3 2.3 4.8-5" /></svg>;
  if (name === "cost") return <svg aria-hidden="true" viewBox="0 0 24 24"><ellipse cx="9" cy="7" rx="6" ry="3" /><path d="M3 7v4c0 1.7 2.7 3 6 3m-6-3c0 1.7 2.7 3 6 3m3-5.8c1-.7 2.7-1.2 5-1.2 3.3 0 6 1.3 6 3s-2.7 3-6 3h-2" /><path d="M12 11v4c0 1.7 2.7 3 6 3s6-1.3 6-3v-4m-12 4c0 1.7 2.7 3 6 3" /></svg>;
  return <svg aria-hidden="true" viewBox="0 0 24 24"><rect x="4" y="5" width="15" height="14" rx="2" /><path d="M19 10h2v4h-2M12 8l-3 5h3l-1 3 4-5h-3l1-3Z" /></svg>;
}

const galleryImages = [
  { src: "/review-model3.webp", alt: "White electric sedan on a city road", position: "center 54%" },
  { src: "/category-evs.webp", alt: "Electric sedan exterior", position: "center 48%" },
  { src: "/review-model3.webp", alt: "Electric sedan from the side", position: "64% 58%" },
  { src: "/aevrino-hero.png", alt: "Electric car in a bright showroom", position: "center 56%" },
  { src: "/category-cars.webp", alt: "White sedan on a light background", position: "center 49%" },
  { src: "/review-model3.webp", alt: "Electric sedan detail view", position: "38% 52%" },
];


type ExpertReviewSection = { heading: string; content: string; image_url: string | null };
type ExpertReviewData = {
  title: string;
  summary: string;
  author: string;
  sections: ExpertReviewSection[];
  pros: Array<string | { item?: string }>;
  cons: Array<string | { item?: string }>;
};

type VehicleDetailApiResponse = { data?: { expert_review?: ExpertReviewData | null; images?: Array<{ url: string; alt_text: string | null }> } };

async function getVehiclePageData(): Promise<VehicleDetailApiResponse["data"] | null> {
  const apiUrl = process.env.LARAVEL_API_URL ?? "http://127.0.0.1:8000";

  try {
    const response = await fetch(`${apiUrl}/api/v1/us/vehicles/2025-tesla-model-3`, {
      headers: { Accept: "application/json" },
      cache: "no-store",
    });

    if (!response.ok) return null;

    const payload = (await response.json()) as VehicleDetailApiResponse;
    return payload.data ?? null;
  } catch {
    return null;
  }
}

function Arrow() {
  return <span aria-hidden="true">→</span>;
}

export default async function TeslaModel3Details() {
  const vehicleData = await getVehiclePageData();
  const expertReview = vehicleData?.expert_review ? {
    ...vehicleData.expert_review,
    pros: (vehicleData.expert_review.pros ?? []).map((point) => typeof point === "string" ? point : point.item ?? "").filter(Boolean),
    cons: (vehicleData.expert_review.cons ?? []).map((point) => typeof point === "string" ? point : point.item ?? "").filter(Boolean),
  } : null;
  const gallery = vehicleData?.images?.length
    ? vehicleData.images.map((image) => ({ src: image.url, alt: image.alt_text ?? "2025 Tesla Model 3 vehicle photo" }))
    : galleryImages;
  const highlights = expertReview?.sections.length
    ? expertReview.sections.map((section) => ({
        title: section.heading,
        text: section.content,
        imageUrl: section.image_url,
        alt: section.heading,
        position: "center",
      }))
    : reviewHighlights.map((section) => ({ ...section, imageUrl: null }));
  const pros = expertReview?.pros.length ? expertReview.pros : vehiclePros;
  const cons = expertReview?.cons.length ? expertReview.cons : vehicleCons;

  return (
    <>
      <SiteHeader />
      <main className="vehicle-detail-page" id="top">
        <nav className="vehicle-breadcrumb" aria-label="Breadcrumb">
          <a href="/#top"><span aria-hidden="true">⌂</span> Home</a><span aria-hidden="true">›</span>
          <a href="/#vehicle-search">Cars</a><span aria-hidden="true">›</span>
          <a href="/#vehicle-search">Tesla</a><span aria-hidden="true">›</span>
          <a href="/#vehicle-search">Model 3</a><span aria-hidden="true">›</span>
          <strong>2025 Tesla Model 3</strong>
        </nav>

        <section className="vehicle-detail-hero" aria-labelledby="vehicle-title">
          <VehicleGallery images={gallery} />

          <div className="vehicle-summary">
            <h1 id="vehicle-title">2025 Tesla Model 3</h1>
            <p className="vehicle-subtitle">Electric Sedan <span>•</span> RWD / AWD <span>•</span> Long Range</p>
            <div className="vehicle-rating-row"><span className="vehicle-rating-star">★</span><strong>4.7</strong><span>(2,985 Reviews)</span></div>
            <div className="vehicle-price-range-row">
              <div className="vehicle-price"><strong>$42,490</strong><span>Starting MSRP <b aria-label="Starting manufacturer suggested retail price">ⓘ</b></span></div>
              <div className="vehicle-range"><span aria-hidden="true">ϟ</span><div><strong>Up to 363 mi</strong><small>EPA Estimated Range</small></div></div>
            </div>
            <div className="vehicle-primary-actions">
              <a className="vehicle-action-primary" href="/#vehicle-search"><span aria-hidden="true">●</span> View Local Inventory <Arrow /></a>
              <a className="vehicle-action-secondary" href="/#vehicle-search"><span aria-hidden="true">⇄</span> Compare This Car</a>
            </div>
            <div className="vehicle-quick-actions">
              <button type="button"><span aria-hidden="true">▦</span><strong>Book a Test Drive</strong></button>
              <button type="button"><span aria-hidden="true">⚒</span><strong>Book a Service</strong></button>
              <button type="button"><span aria-hidden="true">♧</span><strong>Get Price Alerts</strong></button>
              <button type="button"><span aria-hidden="true">♧</span><strong>Share</strong></button>
            </div>
          </div>
        </section>

        <nav className="vehicle-detail-tabs" aria-label="Vehicle details sections">
          <a className="is-active" href="#overview">Overview</a>
          <a href="#specs">Specs</a>
          <a href="#trims">Trims &amp; Pricing</a>
          <a href="#customer-reviews">Reviews (2,985)</a>
          <a href="#compare">Compare</a>
          <a href="#features">Features</a>
          <a href="#ownership">Ownership</a>
          <a href="#faqs">FAQs</a>
        </nav>

        <section className="vehicle-overview-section" id="overview" aria-labelledby="vehicle-overview-title">
          <div className="vehicle-overview-layout">
            <div className="vehicle-review-main">
              <p className="vehicle-review-eyebrow">{expertReview?.author ?? "Aevrino Expert Review"}</p>
              <h2 id="vehicle-overview-title">{expertReview?.title ?? "2025 Tesla Model 3 – In-Depth Review"}</h2>
              <p className="vehicle-review-intro">{expertReview?.summary ?? "A comprehensive, research-backed review of the 2025 Tesla Model 3, covering design, interior, comfort, performance, real-world range, technology, safety, and overall value."}</p>
              <div className="vehicle-review-highlights">
                {highlights.map((item) => (
                  <article className="vehicle-review-highlight" key={item.title}>
                    <div className="vehicle-highlight-image" role="img" aria-label={item.alt} style={{ backgroundPosition: item.position, ...(item.imageUrl ? { backgroundImage: `url("${item.imageUrl}")`, backgroundSize: "cover" } : {}) }} />
                    <div className="vehicle-highlight-copy"><h3>{item.title}</h3><p>{item.text}</p></div>
                  </article>
                ))}
              </div>
              <div className="vehicle-review-metrics" aria-label="Performance highlights">
                {reviewHighlightsMetrics.map((metric) => (
                  <div className="vehicle-review-metric" key={metric.label}>
                    <span className="vehicle-metric-icon" aria-hidden="true">{metric.icon}</span>
                    <div><strong>{metric.label}</strong><b>{metric.value}</b>{metric.note && <small>{metric.note}</small>}</div>
                  </div>
                ))}
              </div>
            </div>

            <aside className="vehicle-review-sidebar" aria-label="Specifications">
              <section className="vehicle-info-card" id="specs" aria-labelledby="vehicle-specs-title">
                <h2 id="vehicle-specs-title">Key Specifications</h2>
                <dl className="vehicle-spec-list">
                  {keySpecifications.map((spec) => (
                    <div className="vehicle-spec-row" key={spec.label}><dt><span aria-hidden="true">{spec.icon}</span>{spec.label}</dt><dd>{spec.value}</dd></div>
                  ))}
                </dl>
              </section>
            </aside>
          </div>
        </section>

        <section className="vehicle-pros-cons-section" id="pros-cons" aria-labelledby="pros-cons-title">
          <h2 className="vehicle-section-title" id="pros-cons-title">Pros &amp; Cons</h2>
          <div className="vehicle-pros-cons-grid">
            <article className="vehicle-pros-cons-card vehicle-pros-card">
              <h3><span aria-hidden="true">✓</span> Pros</h3>
              <ul>{pros.map((item) => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul>
            </article>
            <article className="vehicle-pros-cons-card vehicle-cons-card">
              <h3><span aria-hidden="true">×</span> Cons</h3>
              <ul>{cons.map((item) => <li key={item}><span aria-hidden="true">×</span>{item}</li>)}</ul>
            </article>
          </div>
        </section>

        <section className="vehicle-benefit-strip" aria-label="Technology, safety, ownership and charging details">
          {vehicleBenefits.map((benefit) => (
            <article className="vehicle-benefit" key={benefit.title}>
              <VehicleBenefitIcon name={benefit.icon} />
              <div><h3>{benefit.title}</h3><p>{benefit.description}</p></div>
            </article>
          ))}
        </section>

        <section className="vehicle-videos-section" id="videos" aria-labelledby="vehicle-videos-title">
          <div className="vehicle-videos-heading">
            <h2 id="vehicle-videos-title"><span className="vehicle-youtube-mark" aria-hidden="true">▶</span> Videos: 2025 Tesla Model 3</h2>
            <a href="https://www.youtube.com/results?search_query=2025+Tesla+Model+3+review" target="_blank" rel="noreferrer">View More Videos on YouTube <Arrow /></a>
          </div>
          <div className="vehicle-videos-grid">
            {vehicleVideos.map((video) => (
              <a className="vehicle-video-card" key={video.title} href={`https://www.youtube.com/results?search_query=${encodeURIComponent(video.search)}`} target="_blank" rel="noreferrer" aria-label={`${video.title}, ${video.duration}, ${video.details} (YouTube search)`}>
                <div className={`vehicle-video-thumb vehicle-video-thumb-${video.scene}`}>
                  {video.scene === "review" && <img className="vehicle-video-cover-image" src="/review-model3.webp" alt="" />}
                  {video.scene === "interior" && <span className="vehicle-video-scene vehicle-video-scene-interior" aria-hidden="true" />}
                  {video.scene === "range" && <span className="vehicle-video-scene vehicle-video-scene-range" aria-hidden="true" />}
                  {video.scene === "compare" && <span className="vehicle-video-compare-shot" aria-hidden="true"><img src="/review-model3.webp" alt="" /><img src="/review-crv.webp" alt="" /></span>}
                  <span className="vehicle-video-play-button" aria-hidden="true">▶</span>
                  <span className="vehicle-video-duration">{video.duration}</span>
                </div>
                <strong className="vehicle-video-card-title">{video.title}</strong>
                <span className="vehicle-video-card-meta">{video.details}</span>
              </a>
            ))}
          </div>
        </section>

        <section className="vehicle-trims-section" id="trims" aria-labelledby="vehicle-trims-title">
          <div className="vehicle-trims-panel">
            <div className="vehicle-trims-intro">
              <span className="vehicle-trims-mark" aria-hidden="true">T</span>
              <h2 id="vehicle-trims-title">Explore Tesla<br />Model 3 Trims</h2>
            </div>
            {vehicleTrims.map((trim) => (
              <article className="vehicle-trim-card" key={trim.name}>
                <div className="vehicle-trim-copy">
                  <h3>{trim.name}</h3>
                  <strong>{trim.price}</strong>
                  <span><i aria-hidden="true">ⓘ</i>{trim.range}</span>
                </div>
                <img src={trim.image} alt={`${trim.name} electric sedan`} style={{ objectPosition: trim.position }} />
                <span className="vehicle-trim-arrow" aria-hidden="true">→</span>
              </article>
            ))}
          </div>
        </section>

        <section className="vehicle-similar-section" id="compare" aria-labelledby="vehicle-similar-title">
          <div className="vehicle-similar-heading">
            <h2 className="vehicle-section-title" id="vehicle-similar-title">Similar &amp; Competing Cars</h2>
            <a href="#compare">View All Comparisons <Arrow /></a>
          </div>
          <div className="vehicle-similar-grid">
            {similarVehicles.map((vehicle) => (
              <article className="vehicle-similar-card" key={vehicle.name}>
                <div className="vehicle-similar-image-wrap">
                  <img src={vehicle.image} alt={`Representative electric car image for ${vehicle.name}`} style={{ objectPosition: vehicle.position }} />
                </div>
                <div className="vehicle-similar-copy">
                  <h3>{vehicle.name}</h3>
                  <strong>{vehicle.price}</strong>
                  <span className="vehicle-similar-rating"><i aria-hidden="true">★</i><b>{vehicle.rating}</b><span>({vehicle.reviews})</span></span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="vehicle-customer-reviews" id="customer-reviews" aria-labelledby="customer-reviews-title">
          <div className="vehicle-customer-reviews-heading">
            <div>
              <h2 id="customer-reviews-title">Customer Reviews</h2>
              <p>Share your experience with the 2025 Tesla Model 3.</p>
            </div>
            <a className="vehicle-review-write-link" href="#review-form">Write a Review <Arrow /></a>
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
                    <input type="radio" name="vehicle-review-rating" value={rating} />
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
            <div className="vehicle-review-form-actions"><button type="button">Submit Review <Arrow /></button></div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
