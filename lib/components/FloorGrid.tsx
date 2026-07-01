"use client";

import { PlacedFurniture } from "@/lib/data";

interface Props {
  roomWidth: number;
  roomDepth: number;
  furniture: PlacedFurniture[];
  onRemove: (id: number) => void;
}

export default function FloorGrid({ roomWidth, roomDepth, furniture, onRemove }: Props) {
  // Scale: each foot = 40px
  const scale = 40;
  const gridW = roomWidth * scale;
  const gridH = roomDepth * scale;

  return (
    <div className="relative bg-gray-50 dark:bg-gray-900 border-2 border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden" style={{ width: gridW, height: gridH }}>
      {/* Grid lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
        {Array.from({ length: roomWidth + 1 }).map((_, i) => (
          <line key={`v${i}`} x1={i * scale} y1={0} x2={i * scale} y2={gridH} stroke="#e5e7eb" strokeWidth="0.5" />
        ))}
        {Array.from({ length: roomDepth + 1 }).map((_, i) => (
          <line key={`h${i}`} x1={0} y1={i * scale} x2={gridW} y2={i * scale} stroke="#e5e7eb" strokeWidth="0.5" />
        ))}
      </svg>

      {/* Placed furniture */}
      {furniture.map((piece) => {
        const left = piece.x * scale;
        const top = piece.y * scale;
        const w = (piece.rotation === 90 || piece.rotation === 270) ? piece.depth * scale : piece.width * scale;
        const h = (piece.rotation === 90 || piece.rotation === 270) ? piece.width * scale : piece.depth * scale;

        return (
          <div
            key={piece.id}
            className="absolute flex items-center justify-center rounded-md shadow-sm cursor-pointer transition-transform hover:scale-105 group"
            style={{
              left,
              top,
              width: w,
              height: h,
              backgroundColor: piece.color + "30",
              border: `2px solid ${piece.color}`,
            }}
            onClick={() => onRemove(piece.id)}
            title={`${piece.name} (click to remove)`}
          >
            <span className="text-xs font-semibold text-gray-800 dark:text-gray-200 truncate px-1">
              {piece.icon} {piece.name}
            </span>
            <button
              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={(e) => { e.stopPropagation(); onRemove(piece.id); }}
            >
              ×
            </button>
          </div>
        );
      })}
    </div>
  );
}
