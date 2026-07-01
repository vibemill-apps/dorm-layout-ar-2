"use client";

import { useState, useCallback, useMemo } from "react";
import { presetFurniture, roomPresets, PlacedFurniture, FurnitureItem } from "@/lib/data";
import FurniturePalette from "@/lib/components/FurniturePalette";
import FloorGrid from "@/lib/components/FloorGrid";
import { generateShareText } from "@/lib/utils";

export default function Page() {
  const [roomWidth, setRoomWidth] = useState(10);
  const [roomDepth, setRoomDepth] = useState(12);
  const [furniture, setFurniture] = useState<PlacedFurniture[]>([]);
  const [copied, setCopied] = useState(false);

  const addFurniture = useCallback((item: FurnitureItem) => {
    const newPiece: PlacedFurniture = {
      id: Date.now(),
      name: item.name,
      width: item.width,
      depth: item.depth,
      color: item.color,
      icon: item.icon,
      x: 0,
      y: 0,
      rotation: 0,
    };
    setFurniture((prev) => {
      // Try to place at a random empty spot
      const occupied = new Set(prev.map((p) => `${p.x},${p.y}`));
      let placed = false;
      for (let y = 0; y < roomDepth - newPiece.depth && !placed; y++) {
        for (let x = 0; x < roomWidth - newPiece.width && !placed; x++) {
          if (!occupied.has(`${x},${y}`)) {
            newPiece.x = x;
            newPiece.y = y;
            placed = true;
          }
        }
      }
      if (!placed) {
        newPiece.x = 0;
        newPiece.y = 0;
      }
      return [...prev, newPiece];
    });
  }, [roomWidth, roomDepth]);

  const removeFurniture = useCallback((id: number) => {
    setFurniture((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const clearAll = useCallback(() => {
    setFurniture([]);
  }, []);

  const applyPreset = useCallback((w: number, d: number) => {
    setRoomWidth(w);
    setRoomDepth(d);
  }, []);

  const handleCopy = useCallback(() => {
    const text = generateShareText(roomWidth, roomDepth, furniture.length);
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [roomWidth, roomDepth, furniture.length]);

  const shareSnapshot = useCallback(() => {
    const text = generateShareText(roomWidth, roomDepth, furniture.length);
    // Simulate sharing via Web Share API
    if (navigator.share) {
      navigator.share({ title: "VibeSpace Layout", text });
    } else {
      handleCopy();
    }
  }, [handleCopy, roomWidth, roomDepth, furniture.length]);

  // Compute grid dimensions for preview text
  const areaLabel = useMemo(() => `${roomWidth}' × ${roomDepth}'`, [roomWidth, roomDepth]);

  return (
    <main className="min-h-screen bg-white dark:bg-gray-1050 text-gray-900 dark:text-gray-100 p-4 md:p-8 max-w-5xl mx-auto">
      {/* Tight header */}
      <header className="mb-6 border-b border-gray-200 dark:border-gray-800 pb-4">
        <div className="flex items-center gap-3">
          <span className="text-3xl">🏠</span>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">VibeSpace</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Visualize and rearrange dorm furniture in AR before move-in day.
            </p>
          </div>
        </div>
      </header>

      {/* Room controls */}
      <section className="mb-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-600 dark:text-gray-400">
            Room Width (ft)
          </label>
          <input
            type="number"
            min={4}
            max={30}
            value={roomWidth}
            onChange={(e) => setRoomWidth(Math.max(4, Math.min(30, Number(e.target.value))))}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-600 dark:text-gray-400">
            Room Depth (ft)
          </label>
          <input
            type="number"
            min={4}
            max={30}
            value={roomDepth}
            onChange={(e) => setRoomDepth(Math.max(4, Math.min(30, Number(e.target.value))))}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </section>

      {/* Room presets */}
      <section className="mb-6">
        <div className="flex flex-wrap gap-2">
          {roomPresets.map((preset) => (
            <button
              key={preset.label}
              onClick={() => applyPreset(preset.width, preset.depth)}
              className="px-3 py-1.5 text-xs font-medium border border-gray-300 dark:border-gray-600 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </section>

      {/* Furniture palette */}
      <section className="mb-6">
        <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">
          Furniture
        </h2>
        <FurniturePalette items={presetFurniture} onAdd={addFurniture} />
      </section>

      {/* Floor plan */}
      <section className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
            Floor Plan — {areaLabel}
          </h2>
          {furniture.length > 0 && (
            <button
              onClick={clearAll}
              className="text-xs text-red-500 hover:text-red-600 transition-colors"
            >
              Clear all
            </button>
          )}
        </div>
        <div className="flex justify-center">
          <FloorGrid
            roomWidth={roomWidth}
            roomDepth={roomDepth}
            furniture={furniture}
            onRemove={removeFurniture}
          />
        </div>
        {furniture.length === 0 && (
          <p className="text-center text-sm text-gray-400 dark:text-gray-500 mt-4">
            Tap a furniture item above to place it on the grid. Click a piece to remove it.
          </p>
        )}
      </section>

      {/* Action buttons */}
      <section className="flex flex-wrap gap-3">
        <button
          onClick={shareSnapshot}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
        >
          📸 Share Snapshot
        </button>
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 text-sm font-medium rounded-lg transition-colors"
        >
          {copied ? "✅ Copied!" : "📋 Copy Layout Text"}
        </button>
      </section>
    </main>
  );
}
// good enough
