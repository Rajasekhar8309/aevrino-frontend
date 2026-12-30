"use client";

import { useEffect } from "react";
import { searchQuery, vehicleTool } from "../lib/vehicle-tool";

async function execute(input: unknown, context?: { signal?: AbortSignal }) {
  const query = searchQuery(input);
  if (!query) return { error: "Enter a vehicle search of 2 to 100 characters." };
  const response = await fetch("/mcp", {
    method: "POST", signal: context?.signal, credentials: "omit",
    headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream" },
    body: JSON.stringify({
      jsonrpc: "2.0", id: 1, method: "tools/call",
      params: { name: vehicleTool.name, arguments: { query } },
    }),
  });
  if (!response.ok) return { error: "Vehicle search is temporarily unavailable." };
  const { result, error } = await response.json();
  return result ?? { error: error?.message ?? "Vehicle search failed." };
}

type ModelContext = {
  registerTool(tool: typeof vehicleTool & { execute: typeof execute }, options: { signal: AbortSignal }): void;
  unregisterTool?(name: string): void;
};

export default function VehicleAgent() {
  useEffect(() => {
    const context = (navigator as Navigator & { modelContext?: ModelContext }).modelContext;
    if (!context?.registerTool) return;
    const controller = new AbortController();
    context.registerTool({ ...vehicleTool, execute }, { signal: controller.signal });
    return () => {
      if (context.unregisterTool) context.unregisterTool(vehicleTool.name);
      controller.abort();
    };
  }, []);
  return null;
}
