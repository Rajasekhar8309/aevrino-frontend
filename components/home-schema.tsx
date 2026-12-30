import { vehicleUrlSlug } from "../lib/vehicle-url";

const home = "https://aevrino.com/";
const organization = home + "#organization";
const website = home + "#website";

export default function HomeSchema({ vehicles }: {
  vehicles: { name: string; slug: string; year: number; image_url?: string | null }[];
}) {
  const profiles = process.env.AEVRINO_PROFILE_URLS?.split(",")
    .map(url => url.trim()).filter(url => URL.canParse(url) && url.startsWith("https://"));
  const graph = [
    {
      "@type": "Organization", "@id": organization, name: "Aevrino", url: home,
      description: "Aevrino helps US shoppers research vehicles, compare specifications and read reviews.",
      email: "support@aevrino.com", areaServed: "US",
      contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: "support@aevrino.com", url: home + "contact" },
      ...(profiles?.length ? { sameAs: profiles } : {}),
    },
    {
      "@type": "WebSite", "@id": website, url: home, name: "Aevrino",
      publisher: { "@id": organization }, inLanguage: "en-US",
    },
    {
      "@type": "WebPage", "@id": home + "#page", url: home, name: "Aevrino — Find your next drive",
      isPartOf: { "@id": website }, about: { "@id": organization },
      ...(vehicles.length ? { mainEntity: {
        "@type": "ItemList", name: "Featured Vehicles in the USA",
        itemListElement: vehicles.map((vehicle, i) => ({
          "@type": "ListItem", position: i + 1, item: {
            "@type": "Vehicle", name: vehicle.name,
            url: home + "us/cars/" + encodeURIComponent(vehicleUrlSlug(vehicle.slug, vehicle.year)),
            vehicleModelDate: String(vehicle.year), image: vehicle.image_url || undefined,
          },
        })),
      } } : {}),
    },
  ];
  const data = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: data }} />;
}
