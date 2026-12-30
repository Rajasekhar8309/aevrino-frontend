import { connection } from "next/server";
import { getSitemapVehicles } from "../../lib/sitemap";

export async function GET() {
  await connection();
  const vehicles = await getSitemapVehicles().catch(() => []);
  const links = vehicles.slice(0, 12).map(v =>
    `- [${v.name.replace(/[\[\]\r\n]/g, "")}](https://aevrino.com${v.href})`
  );
  const text = [
    "# Aevrino — Find your next drive",
    "Research US cars, SUVs, trucks, vans and motorcycles. Compare starting prices, specifications, photos and reviews.",
    "[Explore vehicles](https://aevrino.com/vehicles) · [Browse by make](https://aevrino.com/sitemap)",
    ...(links.length ? ["## Vehicles", links.join("\n")] : []),
    "## Research",
    "- [Featured car reviews](https://aevrino.com/#featured-reviews)\n- [Electric cars](https://aevrino.com/#popular-electric-cars)\n- [Cars by budget](https://aevrino.com/#best-cars-by-budget)\n- [Upcoming cars](https://aevrino.com/#upcoming-cars)",
    "[About](https://aevrino.com/about) · [Contact](https://aevrino.com/contact) · [Privacy](https://aevrino.com/privacy-policy)",
    "Email support@aevrino.com",
  ];
  return new Response(text.join("\n\n"), { headers: {
    "Content-Type": "text/markdown; charset=utf-8", Vary: "Accept",
    Link: '<https://aevrino.com/>; rel="canonical"', "Cache-Control": "private, no-store",
  } });
}
