import { getJson } from "@/utils/getJson";
/**
 * Fetched at request time (no-store) rather than build time, since prices
 * are admin-editable and should never go stale behind a static build.
 * Returns null on any failure/empty result so callers fall back to
 * EstimatorWidget/EstimateForm's own FALLBACK_CONFIGURATIONS default.
 */
export async function getEstimatorConfigurations() {
  const data = await getJson("/api/estimator/config", null);
  const withSize = data?.configurations.filter((c) => Boolean(c.size)) ?? [];
  if (withSize.length === 0) return null;

  return withSize.map((c) => ({
    spaceType: c.spaceType,
    size: c.size,
    min: Number(c.unitPriceMin),
    max: Number(c.unitPriceMax),
  }));
}
