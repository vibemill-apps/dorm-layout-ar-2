export interface FurnitureItem {
  id: number;
  name: string;
  width: number; // in feet
  depth: number;
  color: string;
  icon: string;
}

export interface PlacedFurniture extends FurnitureItem {
  x: number; // grid position
  y: number;
  rotation: 0 | 90 | 180 | 270;
}

export const presetFurniture: FurnitureItem[] = [
  { id: 1, name: "Twin XL Bed", width: 3, depth: 6.5, color: "#3B82F6", icon: "🛏️" },
  { id: 2, name: "Lofted Bed", width: 3, depth: 6.5, color: "#8B5CF6", icon: "🛏️" },
  { id: 3, name: "Desk", width: 4, depth: 2, color: "#10B981", icon: "🪑" },
  { id: 4, name: "Chair", width: 1.5, depth: 1.5, color: "#F59E0B", icon: "🪑" },
  { id: 5, name: "Dresser", width: 3, depth: 1.5, color: "#EF4444", icon: "🗄️" },
  { id: 6, name: "Bookshelf", width: 2, depth: 1, color: "#EC4899", icon: "📚" },
  { id: 7, name: "Nightstand", width: 1.5, depth: 1.5, color: "#6366F1", icon: "🪑" },
  { id: 8, name: "Wardrobe", width: 4, depth: 2, color: "#14B8A6", icon: "🚪" },
];

export const roomPresets = [
  { label: "Standard 10x12", width: 10, depth: 12 },
  { label: "Small 8x10", width: 8, depth: 10 },
  { label: "Large 12x16", width: 12, depth: 16 },
];
// adjust
// idk
