export const vehicleTool = {
  name: "search_vehicles",
  description: "Find up to six published US vehicles by make, model or year. Returns names and links to specifications and reviews.",
  inputSchema: {
    type: "object",
    properties: { query: { type: "string", minLength: 2, maxLength: 100 } },
    required: ["query"],
    additionalProperties: false,
  },
  annotations: { readOnlyHint: true },
} as const;

export function searchQuery(input: unknown) {
  if (!input || typeof input !== "object" || !("query" in input) ||
      typeof input.query !== "string" || Object.keys(input).length !== 1) return null;
  const query = input.query.trim();
  return query.length >= 2 && query.length <= 100 ? query : null;
}
