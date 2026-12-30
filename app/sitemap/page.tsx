import type { Metadata } from "next";
import { connection } from "next/server";
import SiteHeader from "../../components/site-header";
import SiteFooter from "../../components/site-footer";
import { getSitemapVehicles } from "../../lib/sitemap";
import "./sitemap.css";

export const instant = false;
export const metadata: Metadata = {
  title: "Sitemap | Aevrino",
  description: "Browse Aevrino vehicle pages by make, find car reviews and explore buying guides.",
  alternates: { canonical: "https://aevrino.com/sitemap" },
};

const groups = [
  { title: "Explore Aevrino", links: [
    ["About Aevrino", "/about"], ["Contact us", "/contact"],
    ["Home", "/"], ["All vehicles", "/vehicles"], ["Vehicle types", "/#vehicle-types"],
    ["Car service", "/#car-service"], ["For dealers", "/#sell"],
  ] },
  { title: "Reviews & guides", links: [
    ["Featured reviews", "/#featured-reviews"], ["Popular cars", "/#popular-cars"],
    ["Electric cars", "/#popular-electric-cars"], ["Cars by budget", "/#best-cars-by-budget"],
    ["Upcoming cars", "/#upcoming-cars"],
  ] },
  { title: "Account & privacy", links: [
    ["Log in", "/login"], ["Create account", "/signup"], ["Privacy Policy", "/privacy-policy"],
    ["Cookies and tracking", "/privacy-policy#cookies"], ["Privacy requests", "/privacy-policy#rights"],
  ] },
];

export default async function SitemapPage() {
  await connection();
  const vehicles = await getSitemapVehicles().catch(error => {
    console.error("Unable to load sitemap vehicles", error);
    return null;
  });
  const makes = new Map<string, Array<{ name: string; href: string }>>();
  const categories = new Map<string, string>();
  for (const vehicle of vehicles ?? []) {
    const models = makes.get(vehicle.make) ?? [];
    models.push(vehicle);
    makes.set(vehicle.make, models);
    categories.set(vehicle.category.slug, vehicle.category.name);
  }

  return (
    <>
      <SiteHeader />
      <main className="site-map" id="top">
        <nav aria-label="Breadcrumb"><a href="/">Home</a> <span aria-hidden="true"> / </span> Sitemap</nav>
        <h1>Sitemap<span>.</span></h1>
        <div className="site-map-grid">
          {groups.map(({ title, links }) => (
            <section key={title}>
              <h2>{title}</h2>
              <ul>{links.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
            </section>
          ))}
        </div>
        <section className="site-map-catalog">
          <h2>Vehicles by make</h2>
          <div className="site-map-types">
            {Array.from(categories, ([slug, name]) => (
              <a key={slug} href={`/vehicles?category=${encodeURIComponent(slug)}`}>{name}</a>
            ))}
          </div>
          {makes.size ? (
            <div className="site-map-grid">
              {Array.from(makes, ([make, models]) => (
                <section key={make}>
                  <h3>{make}</h3>
                  <ul>{models.map(({ href, name }) => <li key={href}><a href={href}>{name}</a></li>)}</ul>
                </section>
              ))}
            </div>
          ) : <p>{vehicles ? "No vehicles are listed yet." : "The vehicle directory is temporarily unavailable."} <a href="/vehicles">Browse vehicles</a></p>}
        </section>
        <div className="site-map-end"><a href="/sitemap.xml">XML sitemap</a><a href="#top">Back to top ↑</a></div>
      </main>
      <SiteFooter />
    </>
  );
}
