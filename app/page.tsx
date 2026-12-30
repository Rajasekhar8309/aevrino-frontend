import SiteFooter from "../components/site-footer";
import HomeSchema from "../components/home-schema";

export const metadata = {
  title: "Aevrino — Find your next drive",
  description: "Research US vehicles by make, model and year. Compare starting prices, specifications, photos and expert reviews on Aevrino.",
  alternates: { canonical: "https://aevrino.com/" },
};

export const instant = false;
import SiteHeader from "../components/site-header";
import { vehicleUrlSlug } from "../lib/vehicle-url";

const vehicleTypeImages: Record<string, string> = {
  cars: "/category-cars.webp",
  suvs: "/category-suvs.webp",
  trucks: "/category-trucks.webp",
  vans: "/category-vans.webp",
  motorcycles: "/category-bikes.webp",
};
const fallbackVehicleTypes = [
  { slug: "cars", name: "Cars" },
  { slug: "suvs", name: "SUVs" },
  { slug: "trucks", name: "Trucks" },
  { slug: "vans", name: "Vans" },
  { slug: "motorcycles", name: "Bikes" },
];

type VehicleCategory = { slug: string; name: string; image_url?: string | null };
type FeaturedVehicle = {
  id: number;
  slug: string;
  year: number;
  name: string;
  category: { name: string; slug: string };
  powertrain: string | null;
  starting_msrp: number | string | null;
  currency: string;
  image_url: string | null;
  image_alt: string | null;
};

async function getVehicleCategories(): Promise<VehicleCategory[]> {
  const apiUrl = process.env.LARAVEL_API_URL ?? "http://127.0.0.1:8000";

  try {
    const response = await fetch(`${apiUrl}/api/v1/us/vehicle-categories`, {
      headers: { Accept: "application/json" },
      cache: "no-store",
    });

    if (!response.ok) return fallbackVehicleTypes;

    const payload = (await response.json()) as { data?: VehicleCategory[] };
    return payload.data?.length ? payload.data : fallbackVehicleTypes;
  } catch {
    return fallbackVehicleTypes;
  }
}
async function getFeaturedVehicles(): Promise<FeaturedVehicle[]> {
  const apiUrl = process.env.LARAVEL_API_URL ?? "http://127.0.0.1:8000";

  try {
    const response = await fetch(`${apiUrl}/api/v1/us/vehicles?featured=1&per_page=8`, {
      headers: { Accept: "application/json" },
      cache: "no-store",
    });

    if (!response.ok) return [];

    const payload = (await response.json()) as { data?: FeaturedVehicle[] };
    return payload.data ?? [];
  } catch {
    return [];
  }
}

function formatVehiclePrice(price: number | string | null, currency: string): string {
  if (price === null || price === "") return "Price on request";

  const numericPrice = Number(price);
  if (!Number.isFinite(numericPrice)) return "Price on request";

  try {
    return new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(numericPrice);
  } catch {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(numericPrice);
  }
}

const carReviews = [
  {
    name: "2025 Toyota Camry Review",
    rating: "4.6/5",
    image: "/review-camry.webp",
    imageAlt: "Red midsize sedan on a city road",
    tags: ["Review", "Sedan", "Pros & Cons"],
    summary: "A refined, reliable sedan with great fuel efficiency and a comfortable ride.",
  },
  {
    name: "2025 Tesla Model 3 Review",
    rating: "4.7/5",
    image: "/review-model3.webp",
    imageAlt: "White electric sedan beside a modern city",
    tags: ["Review", "Range", "Charging"],
    summary: "A leading EV with impressive range, performance, and modern tech.",
  },
  {
    name: "2025 Ford F-150 Review",
    rating: "4.8/5",
    image: "/review-f150.webp",
    imageAlt: "Dark full-size pickup on a scenic road",
    tags: ["Review", "Towing", "Payload"],
    summary: "A powerful and versatile truck built for work, family, and adventure.",
  },
  {
    name: "2025 Honda CR-V Review",
    rating: "4.6/5",
    image: "/review-crv.webp",
    imageAlt: "Blue compact crossover on a leafy road",
    tags: ["Review", "SUV", "Features"],
    summary: "A practical and spacious SUV with great comfort, safety, and value.",
  },
];

const popularCars = [
  { name: "Toyota Camry", price: "$26,900", image: "/review-camry.webp", imageAlt: "Red Toyota Camry sedan" },
  { name: "Honda CR-V", price: "$31,500", image: "/review-crv.webp", imageAlt: "Blue Honda CR-V SUV" },
  { name: "Chevrolet Equinox", price: "$28,600", image: "/category-hybrids.webp", imageAlt: "Dark Chevrolet-style crossover" },
  { name: "Ford F-150", price: "$37,900", image: "/review-f150.webp", imageAlt: "Dark Ford F-150 pickup truck" },
  { name: "Tesla Model 3", price: "$42,990", image: "/review-model3.webp", imageAlt: "White Tesla Model 3 electric sedan" },
  { name: "Hyundai Tucson", price: "$28,705", image: "/category-suvs.webp", imageAlt: "Silver Hyundai-style SUV" },
];

const popularElectricCars = [
  { name: "Tesla Model Y", rating: "4.7", price: "$44,990", range: 337, image: "/category-suvs.webp", imageAlt: "Silver electric SUV" },
  { name: "Tesla Model 3", rating: "4.7", price: "$38,990", range: 363, image: "/review-model3.webp", imageAlt: "White electric sedan on a city road" },
  { name: "Hyundai IONIQ 5", rating: "4.6", price: "$43,975", range: 303, image: "/category-evs.webp", imageAlt: "White electric vehicle in a studio" },
  { name: "Chevrolet Equinox EV", rating: "4.5", price: "$34,995", range: 319, image: "/category-hybrids.webp", imageAlt: "Dark electric crossover" },
  { name: "Ford Mustang Mach-E", rating: "4.5", price: "$39,995", range: 320, image: "/review-crv.webp", imageAlt: "Blue electric crossover on a leafy road" },
];

const budgetCarPicks = [
  { budget: "Under $20,000", description: ["Great value cars", "for smart buyers"], image: "/category-cars.webp", imageAlt: "White sedan for value-minded buyers", tone: "budget-tone-rose" },
  { budget: "$20,000 – $30,000", description: ["Reliable and", "feature-packed options"], image: "/category-hybrids.webp", imageAlt: "Dark hybrid vehicle on a light studio backdrop", tone: "budget-tone-pink" },
  { budget: "$30,000 – $40,000", description: ["Popular cars with", "great performance"], image: "/category-evs.webp", imageAlt: "White electric sedan", tone: "budget-tone-blue" },
  { budget: "$40,000 – $50,000", description: ["Premium features", "and more space"], image: "/category-suvs.webp", imageAlt: "Silver SUV", tone: "budget-tone-lavender" },
  { budget: "Above $50,000", description: ["Luxury, power", "and top technology"], image: "/category-trucks.webp", imageAlt: "Dark truck on a light studio backdrop", tone: "budget-tone-peach" },
];

const upcomingCars = [
  { name: "2026 Toyota RAV4", note: "Next-Gen • Expected: Spring 2026", image: "/category-suvs.webp", imageAlt: "Silver compact SUV" },
  { name: "2026 Honda Passport", note: "Redesigned • Expected: Mid 2026", image: "/category-hybrids.webp", imageAlt: "Dark midsize SUV" },
  { name: "2027 Rivian R2", note: "New EV SUV • Expected: 2027", image: "/category-trucks.webp", imageAlt: "Dark electric utility vehicle" },
  { name: "2026 BMW i5", note: "Updated EV • Expected: Early 2026", image: "/category-evs.webp", imageAlt: "White electric sedan" },
];




function ArrowIcon() {
  return <span aria-hidden="true" className="arrow">→</span>;
}

export default async function Home() {
  const [vehicleTypes, featuredVehicles] = await Promise.all([
    getVehicleCategories(),
    getFeaturedVehicles(),
  ]);

  return (
    <>
    <main className="home-page" id="top">
      <HomeSchema vehicles={featuredVehicles} />
      <SiteHeader />

      <section className="hero" aria-labelledby="hero-heading">
        <img className="hero-image" src="/aevrino-hero.png" alt="Silver electric sedan in a bright modern studio" />
        <div className="hero-copy">
          <div className="hero-eyebrow">THE ALL-IN-ONE VEHICLE PLATFORM</div>
          <h1 id="hero-heading">Find Your<br />Next Drive<span>.</span></h1>
          <p>Discover, compare and buy vehicles across the USA.<br />Book trusted car services and car washes in one place.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="/vehicles">Explore Vehicles <ArrowIcon /></a>
          </div>
        </div>
      </section>



      <section className="category-section" id="vehicle-types" aria-labelledby="category-heading">
        <div className="category-heading">
          <h2 id="category-heading">Browse by Vehicle Type</h2>
          <a href="/vehicles">View All Categories <ArrowIcon /></a>
        </div>
        <div className="vehicle-type-grid">
          {vehicleTypes.map(({ name, slug, image_url }) => (
            <a className="vehicle-type-card" href={`/vehicles?category=${encodeURIComponent(slug)}`} key={slug}>
              <img className="vehicle-type-art" src={image_url ?? vehicleTypeImages[slug] ?? "/category-cars.webp"} alt="" />
              <strong>{name}</strong>
            </a>
          ))}
        </div>
      </section>

      {featuredVehicles.length > 0 && (
        <section className="featured-vehicles-section" id="featured-vehicles" aria-labelledby="featured-vehicles-heading">
          <div className="featured-vehicles-heading">
            <h2 id="featured-vehicles-heading">Featured Vehicles in the USA</h2>
            <a href="/vehicles">View All Vehicles <ArrowIcon /></a>
          </div>
          <div className="featured-vehicles-grid">
            {featuredVehicles.map((vehicle) => (
              <a className="featured-vehicle-card" href={`/us/cars/${encodeURIComponent(vehicleUrlSlug(vehicle.slug, vehicle.year))}`} key={vehicle.id}>
                <div className="featured-vehicle-image-wrap">
                  <img src={vehicle.image_url ?? vehicleTypeImages[vehicle.category.slug] ?? "/category-cars.webp"} alt={vehicle.image_alt ?? `${vehicle.name} vehicle`} />
                  <span className="featured-vehicle-badge">Featured</span>
                </div>
                <div className="featured-vehicle-copy">
                  <span className="featured-vehicle-category">{vehicle.category.name}{vehicle.powertrain ? ` · ${vehicle.powertrain.replaceAll("-", " ")}` : ""}</span>
                  <strong>{vehicle.name}</strong>
                  <span className="featured-vehicle-price">{formatVehiclePrice(vehicle.starting_msrp, vehicle.currency)} <small>starting MSRP</small></span>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      <section className="reviews-section" id="featured-reviews" aria-labelledby="reviews-heading">
        <div className="reviews-heading">
          <div className="reviews-heading-copy">
            <h2 id="reviews-heading">Featured Car Reviews</h2>
            <p>Expert reviews, real-world insights, and in-depth comparisons.</p>
          </div>
          <a className="reviews-view-all" href="#featured-reviews">View All Reviews <ArrowIcon /></a>
        </div>
        <div className="reviews-grid">
          {carReviews.map((review) => (
            <article className="review-card" key={review.name}>
              <div className="review-image-wrap">
                <img src={review.image} alt={review.imageAlt} />
                <span className="review-rating"><span aria-hidden="true">★</span> {review.rating}</span>
              </div>
              <div className="review-copy">
                <h3>{review.name}</h3>
                <div className="review-tags" aria-label="Review topics">
                  {review.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                <p>{review.summary}</p>
                <span className="review-arrow" aria-hidden="true">→</span>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="popular-cars-section" id="popular-cars" aria-labelledby="popular-cars-heading">
        <div className="popular-cars-heading">
          <h2 id="popular-cars-heading">Popular Cars in the USA</h2>
        </div>
        <div className="popular-cars-grid">
          {popularCars.map((car) => (
            <article className="popular-car-card" key={car.name}>
              <div className="popular-car-image-wrap">
                <img src={car.image} alt={car.imageAlt} />
              </div>
              <div className="popular-car-copy">
                <strong>{car.name}</strong>
                <span>From {car.price}</span>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="popular-electric-section" id="popular-electric-cars" aria-labelledby="popular-electric-heading">
        <div className="popular-electric-heading">
          <h2 id="popular-electric-heading">Popular Electric Cars in the USA</h2>
          <a href="/vehicles?type=electric">View All EVs <ArrowIcon /></a>
        </div>
        <div className="popular-electric-grid">
          {popularElectricCars.map((car) => (
            <article className="popular-electric-card" key={car.name}>
              <div className="popular-electric-image-wrap">
                <img src={car.image} alt={car.imageAlt} />
                <span className="popular-electric-rating"><span aria-hidden="true">★</span> {car.rating}</span>
              </div>
              <div className="popular-electric-copy">
                <strong>{car.name}</strong>
                <span className="popular-electric-price">From {car.price}</span>
                <span className="popular-electric-range"><span aria-hidden="true">▣</span> Up to {car.range} mi</span>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="best-budget-section" id="best-cars-by-budget" aria-labelledby="best-budget-heading">
        <div className="best-budget-heading">
          <h2 id="best-budget-heading">Best Cars by Budget</h2>
          <a href="/vehicles">View All Budget Picks <ArrowIcon /></a>
        </div>
        <div className="budget-picks-grid">
          {budgetCarPicks.map((pick) => (
            <a className={`budget-pick-card ${pick.tone}`} href="/vehicles" key={pick.budget}>
              <h3>{pick.budget}</h3>
              <img src={pick.image} alt={pick.imageAlt} />
              <p>{pick.description[0]}<br />{pick.description[1]}</p>
              <span className="budget-pick-arrow"><ArrowIcon /></span>
            </a>
          ))}
        </div>
      </section>
      <section className="upcoming-cars-section" id="upcoming-cars" aria-labelledby="upcoming-cars-heading">
        <div className="upcoming-cars-heading">
          <h2 id="upcoming-cars-heading">Upcoming Cars in the USA</h2>
          <a href="/vehicles">View All Upcoming Cars <ArrowIcon /></a>
        </div>
        <div className="upcoming-cars-grid">
          {upcomingCars.map((car) => (
            <a className="upcoming-car-card" href="/vehicles" key={car.name}>
              <div className="upcoming-car-image-wrap">
                <img src={car.image} alt={car.imageAlt} />
              </div>
              <div className="upcoming-car-copy">
                <strong>{car.name}</strong>
                <span>{car.note}</span>
              </div>
            </a>
          ))}
        </div>
      </section>
      <section className="service-compare-section" aria-label="More ways to use Aevrino">
        <article className="service-compare-card service-promo-card" id="car-service">
          <div className="service-compare-copy">
            <h2>Book a Car Service</h2>
            <p>Oil change, maintenance, repairs<br />and more at trusted local shops.</p>
            <a className="service-compare-button" href="#car-service">Book Service <ArrowIcon /></a>
          </div>
          <div className="service-compare-art service-promo-art" aria-hidden="true">
            <img src="/service-mechanic-banner.webp" alt="" />
          </div>
        </article>
        <article className="service-compare-card compare-promo-card">
          <div className="service-compare-copy">
            <h2>Compare Cars</h2>
            <p>Compare features, prices, MPG,<br />safety, and more to find the right fit.</p>
            <a className="service-compare-button" href="/vehicles">Compare Now <ArrowIcon /></a>
          </div>
          <div className="service-compare-art compare-promo-art" aria-hidden="true">
            <img src="/compare-cars-banner.webp" alt="" />
          </div>
        </article>
      </section>
      <section className="dealer-banner-section" id="sell" aria-labelledby="dealer-banner-heading">
        <div className="dealer-banner-art" aria-hidden="true">
          <img src="/dealer-showroom-banner.webp" alt="" />
        </div>
        <div className="dealer-banner-copy">
          <h2 id="dealer-banner-heading">Are You a Dealer?</h2>
          <p>List your vehicles on Aevrino, reach more buyers,<br className="dealer-banner-break" /> and grow your business across the USA.</p>
        </div>
        <a className="dealer-banner-button" href="#sell">Become a Dealer <ArrowIcon /></a>
      </section>
      </main>
      <SiteFooter />
    </>
  );
}
