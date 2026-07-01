"use client";

import { FurnitureItem } from "@/lib/data";

interface Props {
  items: FurnitureItem[];
  onAdd: (item: FurnitureItem) => void;
}

export default function FurniturePalette({ items, onAdd }: Props) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => onAdd(item)}
          className="flex flex-col items-center gap-1 p-3 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-center"
        >
          <span className="text-2xl">{item.icon}</span>
          <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
            {item.name}
          </span>
          <span className="text-[10px] text-gray-400 dark:text-gray-500">
            {item.width}&apos; × {item.depth}&apos;
          </span>
        </button>
      ))}
    </div>
  );
}
