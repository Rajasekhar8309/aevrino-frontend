import card from "../../public/.well-known/mcp/server-card.json";
import { getSitemapVehicles } from "../../lib/sitemap";
import { searchQuery, vehicleTool } from "../../lib/vehicle-tool";

const { serverInfo, capabilities, protocolVersion } = card;

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== "https://aevrino.com" && origin !== "https://www.aevrino.com" &&
      !(process.env.NODE_ENV === "development" && origin === new URL(request.url).origin)) {
    return new Response(null, { status: 403 });
  }
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") {
    return new Response(null, { status: 415 });
  }
  if (Number(request.headers.get("content-length")) > 16384) return new Response(null, { status: 413 });

  const rpc = await request.json().catch(() => undefined);
  const id = typeof rpc?.id === "string" || typeof rpc?.id === "number" ? rpc.id : null;
  const fail = (code: number, message: string) =>
    Response.json({ jsonrpc: "2.0", id, error: { code, message } }, { status: code === -32700 || code === -32600 ? 400 : 200 });
  const reply = (result: unknown) => Response.json({ jsonrpc: "2.0", id, result });
  if (rpc === undefined) return fail(-32700, "Invalid JSON");
  if (rpc?.jsonrpc !== "2.0" || typeof rpc.method !== "string") return fail(-32600, "Invalid request");
  if (!("id" in rpc)) return new Response(null, { status: 202 });
  if (id === null) return fail(-32600, "Invalid id");

  switch (rpc.method) {
    case "initialize":
      return reply({ protocolVersion, serverInfo, capabilities });
    case "ping":
      return reply({});
    case "tools/list":
      return reply({ tools: [vehicleTool] });
    case "tools/call": {
      const query = searchQuery(rpc.params?.arguments);
      if (rpc.params?.name !== vehicleTool.name || !query) return fail(-32602, "Expected search_vehicles with a query of 2 to 100 characters");
      try {
        const terms = query.toLowerCase().split(/\s+/);
        const matches = (await getSitemapVehicles())
          .filter(v => terms.every(term => v.name.toLowerCase().includes(term)))
          .slice(0, 6)
          .map(v => ({ name: v.name, url: "https://aevrino.com" + v.href }));
        return reply({ content: [{ type: "text", text: JSON.stringify(matches) }] });
      } catch {
        return reply({ isError: true, content: [{ type: "text", text: "Vehicle catalog temporarily unavailable." }] });
      }
    }
    default:
      return fail(-32601, "Method not found");
  }
}
