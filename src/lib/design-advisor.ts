import { z } from "zod";

export const portfolioPages = ["Home", "About", "Skills", "Experience", "Education", "Contact"] as const;
export const designBriefSchema = z.object({
  page: z.enum(portfolioPages),
  style: z.string().trim().min(3, "Describe your style in a few words.").max(1000, "Keep your style under 1,000 characters."),
});
export const designSuggestionSchema = z.object({
  title: z.string().min(1).max(120),
  direction: z.string().min(1).max(1800),
  palette: z.array(z.object({
    name: z.string().min(1).max(60),
    hex: z.string().regex(/^#[0-9a-fA-F]{6}$/),
    role: z.string().min(1).max(240),
  })).length(5),
  sculpture: z.string().min(1).max(1200),
  materials: z.string().min(1).max(1200),
  motion: z.string().min(1).max(1200),
});
export type DesignSuggestion = z.infer<typeof designSuggestionSchema>;
export type DesignBrief = z.infer<typeof designBriefSchema>;

export const designOutputFormat = {
  type: "json_schema" as const,
  name: "portfolio_design_direction",
  strict: true,
  schema: {
    type: "object",
    additionalProperties: false,
    required: ["title", "direction", "palette", "sculpture", "materials", "motion"],
    properties: {
      title: { type: "string" },
      direction: { type: "string" },
      palette: { type: "array", minItems: 5, maxItems: 5, items: {
        type: "object", additionalProperties: false, required: ["name", "hex", "role"],
        properties: { name: { type: "string" }, hex: { type: "string" }, role: { type: "string" } },
      } },
      sculpture: { type: "string" },
      materials: { type: "string" },
      motion: { type: "string" },
    },
  },
};