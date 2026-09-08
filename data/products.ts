export type Product = {
  id: string;
  name: string;
  slug: string;
  price: number;
  capsuleQuantity: number;
  shortDescription: string;
  overview: string;
  productDetails: Array<{ label: string; value: string }>;
  claimedWeightLossRange: string;
  keyEffect: string;
  ingredients: string[];
  benefits: string[];
  precautions: string;
  possibleSideEffects: string;
  importantInformation?: string;
  productImage: string;
  qrCodeUrl: string;
  accent: "sunflower" | "pink" | "blue";
  productType: string;
};

const productBaseUrl = "https://www.lishoudistributonph.com";

export const products: Product[] = [
  {
    id: "blue-butterfly",
    name: "LISHOU Blue Butterfly",
    slug: "blue-butterfly",
    price: 2149,
    capsuleQuantity: 40,
    shortDescription:
      "A slimming-focused daily capsule formula designed to complement a balanced lifestyle and wellness routine.",
    overview:
      "Lishou Blue is a dietary supplement presented in a convenient 40-capsule format. Its formula combines selected botanical ingredients and is designed as part of a slimming and weight-management routine.",
    productDetails: [
      { label: "Product Type", value: "Dietary Supplement" },
      { label: "Format", value: "Capsules" },
      { label: "Quantity", value: "40 Capsules" },
      { label: "Origin / Distribution", value: "Philippines" },
      { label: "Claimed Weight-Loss Range", value: "8–15 lbs" },
      {
        label: "Key Effect",
        value: "Slimming • Weight Management Support • Original Slimming Formula",
      },
    ],
    claimedWeightLossRange: "8–15 lbs",
    keyEffect: "Slimming • Weight Management Support • Original Slimming Formula",
    ingredients: ["Tuckahoe", "Lotus", "Bitter Orange Fruit"],
    benefits: [
      "Slimming & Weight Management Support",
      "Supports a Slimming-Focused Lifestyle",
      "Helps Complement a Balanced Diet & Healthy Lifestyle",
      "Convenient Daily Capsule Formula",
    ],
    precautions:
      "For adults aged 16–65 years. Not recommended for pregnant or breastfeeding women, individuals under 16, people with cardiovascular conditions or a history of stroke, or those taking medication without professional advice.",
    possibleSideEffects:
      "Dizziness, stomach discomfort, nausea, diarrhea, or increased heart rate may occur, particularly in sensitive individuals or people with heart conditions.",
    importantInformation:
      "Lishou Blue is a dietary supplement, not a medicine. It is not intended to diagnose, treat, cure, or prevent any disease. The 8–15 lbs weight-loss range is a claimed range and individual results may vary depending on diet, lifestyle, body composition, and other individual factors.",
    productImage: "/images/products/blue-butterfly-front-back.png",
    qrCodeUrl: `${productBaseUrl}/products/blue-butterfly`,
    accent: "blue",
    productType: "Dietary Supplement",
  },
  {
    id: "pink-butterfly",
    name: "LISHOU Pink Butterfly",
    slug: "pink-butterfly",
    price: 1449,
    capsuleQuantity: 40,
    shortDescription:
      "A beauty-focused formula with Glutathione and Collagen designed to support slimming and skin wellness goals.",
    overview:
      "Lishou Pink is a dietary supplement presented in a convenient 40-capsule format. Its formula combines selected botanical ingredients with Glutathione and Collagen, designed as part of a slimming and beauty-focused routine.",
    productDetails: [
      { label: "Product Type", value: "Dietary Supplement" },
      { label: "Format", value: "Capsules" },
      { label: "Quantity", value: "40 Capsules" },
      { label: "Origin / Distribution", value: "Philippines" },
      { label: "Claimed Weight-Loss Range", value: "8–15 lbs" },
      {
        label: "Key Effect",
        value: "Slimming • Double Skin Whitening • Clearer, Radiant & Youthful-Looking Skin",
      },
    ],
    claimedWeightLossRange: "8–15 lbs",
    keyEffect: "Slimming • Double Skin Whitening • Clearer, Radiant & Youthful-Looking Skin",
    ingredients: [
      "Tuckahoe",
      "Lotus",
      "Bitter Orange Fruit",
      "Glutathione",
      "Collagen",
    ],
    benefits: [
      "Slimming & Weight Management Support",
      "Beauty & Skin Wellness Support",
      "Brighter-Looking Complexion",
      "More Even-Looking Skin Tone",
      "Collagen Support for Healthy-Looking Skin",
    ],
    precautions:
      "For adults aged 16–65 years. Not recommended for pregnant or breastfeeding women, individuals under 16, people with cardiovascular conditions or a history of stroke, or those taking medication without professional advice.",
    possibleSideEffects:
      "Dizziness, stomach discomfort, nausea, diarrhea, or increased heart rate may occur, particularly in sensitive individuals or people with heart conditions.",
    importantInformation:
      "Lishou Pink is a dietary supplement, not a medicine. Individual results may vary. Always follow the recommended dosage and directions stated on the original product packaging.",
    productImage: "/images/products/pink-butterfly-front-back.png",
    qrCodeUrl: `${productBaseUrl}/products/pink-butterfly`,
    accent: "pink",
    productType: "Dietary Supplement",
  },
  {
    id: "sunflower",
    name: "LISHOU Sunflower",
    slug: "sunflower",
    price: 2399,
    capsuleQuantity: 40,
    shortDescription:
      "A wellness-focused formula combining selected botanicals with Sunflower Extract, L-Carnitine and Vitamin C.",
    overview:
      "Lishou Sunflower is a dietary supplement presented in a convenient 40-capsule format. Its formula combines selected botanical ingredients with Sunflower Extract, L-Carnitine and Vitamin C, designed as part of a slimming and wellness-focused routine.",
    productDetails: [
      { label: "Product Type", value: "Dietary Supplement" },
      { label: "Format", value: "Capsules" },
      { label: "Quantity", value: "40 Capsules" },
      { label: "Origin / Distribution", value: "Philippines" },
      { label: "Claimed Weight-Loss Range", value: "10–20 lbs" },
      {
        label: "Key Effect",
        value: "Double Slimming • Youthful-Looking Skin • Brighter & More Even Skin Tone",
      },
    ],
    claimedWeightLossRange: "10–20 lbs",
    keyEffect: "Double Slimming • Youthful-Looking Skin • Brighter & More Even Skin Tone",
    ingredients: [
      "Tuckahoe",
      "Lotus",
      "Bitter Orange Fruit",
      "Sunflower Extract",
      "L-Carnitine",
      "Vitamin C",
    ],
    benefits: [
      "Slimming & Weight Management Support",
      "Youthful-Looking Skin",
      "Brighter Complexion",
      "More Even-Looking Skin Tone",
    ],
    precautions:
      "For adults aged 16–65 years. Not recommended for pregnant or breastfeeding women, individuals under 16, people with cardiovascular conditions or a history of stroke, or those taking medication without professional advice.",
    possibleSideEffects:
      "Dizziness, stomach discomfort, nausea, diarrhea, or increased heart rate may occur, particularly in sensitive individuals or people with heart conditions.",
    importantInformation:
      "Always follow the recommended dosage and directions stated on the original product packaging.",
    productImage: "/images/products/sunflower-front-back.png",
    qrCodeUrl: `${productBaseUrl}/products/sunflower`,
    accent: "sunflower",
    productType: "Dietary Supplement",
  },
];

export const productIndex = Object.fromEntries(
  products.map((product) => [product.slug, product]),
) as Record<string, Product>;

export const formatPrice = (value: number) =>
  new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    maximumFractionDigits: 0,
  }).format(value);
