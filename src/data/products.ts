import type { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: 1,
    name: "Coca-Cola",
    emoji: "🥤",
    description: "Classic refreshing Coca-Cola",
    sizes: [
      { size: "250 ml", unit: "Bottle" },
      { size: "750 ml", unit: "Bottle" },
      { size: "1 L", unit: "Bottle" },
      { size: "1.25 L", unit: "Bottle" },
      { size: "2 L", unit: "Bottle" },
      { size: "250 ml", unit: "Crate" },
    ],
  },

  {
    id: 2,
    name: "Thums Up",
    emoji: "🥤",
    description: "Strong and refreshing soft drink",
    sizes: [
      { size: "250 ml", unit: "Bottle" },
      { size: "750 ml", unit: "Bottle" },
      { size: "1 L", unit: "Bottle" },
      { size: "2 L", unit: "Bottle" },
      { size: "250 ml", unit: "Crate" },
    ],
  },

  {
    id: 3,
    name: "Sprite",
    emoji: "🥤",
    description: "Crisp lemon-lime refreshment",
    sizes: [
      { size: "250 ml", unit: "Bottle" },
      { size: "750 ml", unit: "Bottle" },
      { size: "2 L", unit: "Bottle" },
      { size: "250 ml", unit: "Crate" },
    ],
  },

  {
    id: 4,
    name: "Fanta",
    emoji: "🍊",
    description: "Fun and fruity orange refreshment",
    sizes: [
      { size: "250 ml", unit: "Bottle" },
      { size: "750 ml", unit: "Bottle" },
      { size: "2 L", unit: "Bottle" },
      { size: "250 ml", unit: "Crate" },
    ],
  },

  {
    id: 5,
    name: "Limca",
    emoji: "🍋",
    description: "Refreshing lemon-lime drink",
    sizes: [
      { size: "250 ml", unit: "Bottle" },
      { size: "750 ml", unit: "Bottle" },
      { size: "2 L", unit: "Bottle" },
      { size: "250 ml", unit: "Crate" },
    ],
  },

  {
    id: 6,
    name: "Maaza",
    emoji: "🥭",
    description: "Delicious mango fruit drink",
    sizes: [
      { size: "250 ml", unit: "Bottle" },
      { size: "600 ml", unit: "Bottle" },
      { size: "1.2 L", unit: "Bottle" },
      { size: "250 ml", unit: "Crate" },
    ],
  },

  {
    id: 7,
    name: "Kinley Water",
    emoji: "💧",
    description: "Packaged drinking water",
    sizes: [
      { size: "500 ml", unit: "Bottle" },
      { size: "1 L", unit: "Bottle" },
      { size: "2 L", unit: "Bottle" },
      { size: "500 ml", unit: "Crate" },
    ],
  },
];