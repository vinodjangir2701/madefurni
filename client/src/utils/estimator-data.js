export const FALLBACK_CONFIGURATIONS = [
  { spaceType: "Kitchen", size: "Small", min: 95000, max: 140000 },
  { spaceType: "Kitchen", size: "Medium", min: 145000, max: 185000 },
  { spaceType: "Kitchen", size: "Large", min: 190000, max: 260000 },
  { spaceType: "Bedroom", size: "Small", min: 60000, max: 90000 },
  { spaceType: "Bedroom", size: "Medium", min: 95000, max: 130000 },
  { spaceType: "Bedroom", size: "Large", min: 135000, max: 175000 },
  { spaceType: "Wardrobe", size: "Small", min: 35000, max: 55000 },
  { spaceType: "Wardrobe", size: "Medium", min: 60000, max: 85000 },
  { spaceType: "Wardrobe", size: "Large", min: 90000, max: 120000 },
];

export const FEATURED_PART = {
  name: "Hinges Replacement",
  priceFrom: 1200,
};

export const HARDWARE_CATEGORIES = ["Cabinet", "Bedroom", "Kitchen", "Wardrobe"];

export const HARDWARE_PRODUCTS = {
  Cabinet: [
    { name: "Soft-Close Hinge Set", priceFrom: 900 },
    { name: "Cabinet Handle Set", priceFrom: 450 },
  ],
  Bedroom: [
    { name: "Hydraulic Bed Assembly", priceFrom: 1200 },
    { name: "Drawer Channel Set", priceFrom: 1200 },
  ],
  Kitchen: [
    { name: "Wood Surface", priceFrom: 1200 },
    { name: "Drawer Channel Set", priceFrom: 1200 },
  ],
  Wardrobe: [
    { name: "Sliding Door Track", priceFrom: 1500 },
    { name: "Wardrobe Hinge Set", priceFrom: 950 },
  ],
};
