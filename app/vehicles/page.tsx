import type { Metadata } from "next";
import SiteFooter from "../../components/site-footer";
import SiteHeader from "../../components/site-header";
import { vehicleUrlSlug } from "../../lib/vehicle-url";

export const instant = false;

export const metadata: Metadata = { title: "Search Vehicles | Aevrino" };

type VehicleResult = {
  id: number;
  slug: string;
  year: number;
  name: string;
  category: { name: string };
  powertrain: string | null;
  starting_msrp: number | string | null;
  currency: string;
  image_url: string | null;
  image_alt: string | null;
};

type PageProps = { searchParams: Promise<{ q?: string; category?: string; make?: string; model?: string; max_price?: string }> };

async function searchVehicles(query: string, category: string, make: string, model: string, maxPrice: string): Promise<VehicleResult[]> {
  const apiUrl = process.env.LARAVEL_API_URL ?? "http://127.0.0.1:8000";
  const params = new URLSearchParams({ per_page: "48" });
  if (query) params.set("q", query);
  if (category) params.set("category", category);
  if (make) params.set("make", make);
  if (model && !query) params.set("q", model);
  if (maxPrice) params.set("max_price", maxPrice);

  try {
    const response = await fetch(`${apiUrl}/api/v1/us/vehicles?${params}`, {
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
    if (!response.ok) return [];
    const payload = await response.json() as { data?: VehicleResult[] };
    return payload.data ?? [];
  } catch {
    return [];
  }
}

function formatPrice(price: number | string | null, currency: string): string {
  if (price === null || price === "") return "Price on request";
  const amount = Number(price);
  if (!Number.isFinite(amount)) return "Price on request";
  try {
    return new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(amount);
  } catch {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(amount);
  }
}

export default async function VehicleSearchPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const query = params.q?.trim() ?? "";
  const category = params.category?.trim() ?? "";
  const make = params.make?.trim() ?? "";
  const model = params.model?.trim() ?? "";
  const maxPrice = params.max_price?.trim() ?? "";
  const vehicles = await searchVehicles(query, category, make, model, maxPrice);
  const title = query ? `Results for “${query}”` : model ? `Results for “${model}”` : category ? `${category.replaceAll("-", " ")} vehicles` : "Browse vehicles";

  return (
    <>
      <SiteHeader />
      <main className="vehicle-results-page">
        <form className="vehicle-results-search" action="/vehicles" method="get" role="search">
          <svg className="vehicle-search-icon" aria-hidden="true" viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.7" /><path d="m16 16 4.3 4.3" /></svg>
          <input className="vehicle-search-input" type="text" name="q" aria-label="Search vehicles" placeholder="Search" defaultValue={query} autoComplete="off" />
          <button className="vehicle-search-clear" type="reset" aria-label="Clear search">×</button>
        </form>
        <section aria-labelledby="vehicle-results-title">
          <div className="vehicle-results-heading"><h1 id="vehicle-results-title">{title}</h1><p>{vehicles.length} {vehicles.length === 1 ? "vehicle" : "vehicles"} found</p></div>
          {vehicles.length ? (
            <div className="vehicle-results-grid">
              {vehicles.map((vehicle) => (
                <a className="featured-vehicle-card" href={`/us/cars/${encodeURIComponent(vehicleUrlSlug(vehicle.slug, vehicle.year))}`} key={vehicle.id}>
                  <div className="featured-vehicle-image-wrap"><img src={vehicle.image_url ?? "/category-cars.webp"} alt={vehicle.image_alt ?? `${vehicle.name} vehicle`} /></div>
                  <div className="featured-vehicle-copy"><span className="featured-vehicle-category">{vehicle.category.name}{vehicle.powertrain ? ` · ${vehicle.powertrain}` : ""}</span><strong>{vehicle.name}</strong><span className="featured-vehicle-price">{formatPrice(vehicle.starting_msrp, vehicle.currency)}</span></div>
                </a>
              ))}
            </div>
          ) : <p className="vehicle-results-empty">No vehicles matched your search. Try another make or model.</p>}
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
