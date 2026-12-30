import { cacheLife } from "next/cache";
import { vehicleUrlSlug } from "./vehicle-url";

type Vehicle = {
  slug: string;
  year: number;
  name: string;
  make: { name: string };
  category: { name: string; slug: string };
};

export async function getSitemapVehicles() {
  "use cache";
  cacheLife("minutes");

  const api = (process.env.LARAVEL_API_URL ?? "http://127.0.0.1:8000").replace(/\/$/, "");
  const links = new Map<string, { name: string; make: string; category: Vehicle["category"] }>();
  let lastPage = 1;
  for (let page = 1; page <= lastPage; page++) {
    const response = await fetch(`${api}/api/v1/us/vehicles?per_page=48&page=${page}`, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`Vehicle catalog returned ${response.status}`);
    const { data, meta }: { data: Vehicle[]; meta: { last_page: number } } = await response.json();
    lastPage = meta.last_page;
    for (const vehicle of data) {
      const slug = vehicleUrlSlug(vehicle.slug, vehicle.year);
      links.set(`/us/cars/${encodeURIComponent(slug)}`, {
        name: vehicle.name, make: vehicle.make.name, category: vehicle.category,
      });
    }
  }
  return Array.from(links, ([href, item]) => ({ href, ...item }))
    .sort((a, b) => a.make.localeCompare(b.make, "en") || a.name.localeCompare(b.name, "en"));
}
