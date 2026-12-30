import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { getSitemapVehicles } from "../lib/sitemap";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const vehicles = await getSitemapVehicles().catch(error => {
    console.error("Unable to load sitemap vehicles", error);
    return [];
  });
  return ["/", "/vehicles", "/about", "/contact", "/privacy-policy", "/sitemap", ...vehicles.map(v => v.href)]
    .map(path => ({ url: `https://aevrino.com${path}` }));
}
