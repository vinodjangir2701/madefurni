export const ESTIMATE_TABLE = {
  Kitchen: {
    Small: { min: 95000, max: 140000 },
    Medium: { min: 145000, max: 185000 },
    Large: { min: 190000, max: 260000 },
  },
  Bedroom: {
    Small: { min: 60000, max: 90000 },
    Medium: { min: 95000, max: 130000 },
    Large: { min: 135000, max: 175000 },
  },
  Wardrobe: {
    Small: { min: 35000, max: 55000 },
    Medium: { min: 60000, max: 85000 },
    Large: { min: 90000, max: 120000 },
  },
  "Living Room": {
    Small: { min: 70000, max: 100000 },
    Medium: { min: 105000, max: 140000 },
    Large: { min: 145000, max: 190000 },
  },
};

export function lookupEstimate(spaceType, size) {
  return ESTIMATE_TABLE[spaceType]?.[size] ?? null;
}
