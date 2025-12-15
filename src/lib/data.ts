export interface Product {
  id: string;
  name: string;
  baseImage: string;
  price: number;
  description: string;
  customizableParts: string[];
  options: {
    colors: string[];
    materials: string[];
  };
}

export interface SavedDesign {
  id: string;
  userId: string;
  productId: string;
  customizations: {
    upper: { color: string; material: string };
    sole: { color: string; material: string };
    laces: { color: string; material: string };
    [key: string]: any; // Allow for other parts
  };
  text?: string;
  previewImage: string;
  tags: string[];
  created_at: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "uuid-1",
    name: "Air Max 90",
    baseImage: "https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=2670&auto=format&fit=crop", // Placeholder
    price: 129.00,
    description: "The classic silhouette that started it all. Customize every detail to match your style.",
    customizableParts: ["sole", "upper", "laces"],
    options: {
      colors: ["#EF4444", "#3B82F6", "#10B981", "#000000", "#FFFFFF", "#F59E0B"],
      materials: ["leather", "canvas", "suede"],
    },
  },
  {
    id: "uuid-2",
    name: "Dunk Low",
    baseImage: "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=2612&auto=format&fit=crop", // Placeholder
    price: 110.00,
    description: "Streetwear icon ready for your personal touch.",
    customizableParts: ["sole", "upper", "laces", "swoosh"],
    options: {
      colors: ["#EF4444", "#3B82F6", "#10B981", "#000000", "#FFFFFF", "#8B5CF6"],
      materials: ["leather", "suede"],
    },
  },
];

export const SAVED_DESIGNS: SavedDesign[] = [
  {
    id: "design-1",
    userId: "uuid-user",
    productId: "uuid-1",
    customizations: {
      upper: { color: "#EF4444", material: "leather" },
      sole: { color: "#FFFFFF", material: "rubber" },
      laces: { color: "#000000", material: "nylon" },
    },
    text: "Red Beast",
    previewImage: "https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=2670&auto=format&fit=crop",
    tags: ["summer", "bold"],
    created_at: "2023-10-10T10:00:00Z",
  },
];

export const getProductById = (id: string) => PRODUCTS.find((p) => p.id === id);

export const getSavedDesignsByUserId = (userId: string) => SAVED_DESIGNS.filter((d) => d.userId === userId);
