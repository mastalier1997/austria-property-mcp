/** Inputs and generators shared by several test files. */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import fc from "fast-check";
import type { UnderwriteInput } from "../src/index.js";

/** A financed condominium in an ordinary deal. */
export const BASE_UNDERWRITE: UnderwriteInput = {
  valuationDate: "2026-10-18",
  purchasePrice: 250_000,
  broker: { commissionPct: 3, sellerPaysCommission: true },
  financing: { loanAmount: 160_000, ratePct: 3.8, termYears: 25 },
  property: { livingAreaM2: 60, ownership: "condominium", buildingPermitDate: "1990-01-01" },
  rent: { netColdMonthly: 1_000, operatingCostsMonthly: 180 },
};

/** EUR amounts in whole cents. */
export const euros = (min: number, max: number) => fc.integer({ min: min * 100, max: max * 100 }).map((c) => c / 100);

/** Percentages with two decimals, e.g. 3.57. */
export const pct = (max: number) => fc.integer({ min: 0, max: max * 100 }).map((n) => n / 100);

/** Every golden case in fixtures/golden/<kind>, sorted by file name. */
export function goldenCases<T>(kind: "acquisition" | "underwrite"): T[] {
  const dir = join(import.meta.dirname, "../../../fixtures/golden", kind);
  return readdirSync(dir)
    .filter((file) => file.endsWith(".json"))
    .sort()
    .map((file) => JSON.parse(readFileSync(join(dir, file), "utf8")) as T);
}
