import { describe, expect, it } from "vitest";
import { designBriefSchema, designSuggestionSchema, portfolioPages } from "@/lib/design-advisor";

describe("Design advisor", () => {
  it.each(portfolioPages)("accepts a visual brief for %s", page => {
    expect(designBriefSchema.parse({ page, style: "  emerald glass  " })).toEqual({ page, style: "emerald glass" });
  });
  it("rejects unknown pages", () => {
    expect(designBriefSchema.safeParse({ page: "Admin", style: "glass" }).success).toBe(false);
  });
  it("rejects empty and oversized style input", () => {
    expect(designBriefSchema.safeParse({ page: "Home", style: "   " }).success).toBe(false);
    expect(designBriefSchema.safeParse({ page: "Home", style: "a".repeat(1001) }).success).toBe(false);
  });
  it("validates five colors and rejects styling injection", () => {
    const suggestion = { title: "Emerald", direction: "Architectural", sculpture: "Interlocking rings", materials: "Glass", motion: "Gentle rotation", palette: Array.from({ length: 5 }, () => ({ name: "Emerald", hex: "#167D61", role: "Sculpture" })) };
    expect(designSuggestionSchema.safeParse(suggestion).success).toBe(true);
    expect(designSuggestionSchema.safeParse({ ...suggestion, palette: suggestion.palette.slice(0, 4) }).success).toBe(false);
    expect(designSuggestionSchema.safeParse({ ...suggestion, palette: suggestion.palette.map(c => ({ ...c, hex: "url(https://example.com)" })) }).success).toBe(false);
  });
});