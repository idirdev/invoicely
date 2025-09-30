"use client";

import { LineItem } from "@/lib/types";
import { calcLineTotal, formatCurrency } from "@/lib/calculations";

interface LineItemRowProps {
  item: LineItem;
  currency: string;
  canDelete: boolean;
  onUpdate: (id: string, field: keyof Omit<LineItem, "id">, value: string | number) => void;
  onRemove: (id: string) => void;
}

export default function LineItemRow({
  item,
  currency,
  canDelete,
  onUpdate,
  onRemove,
}: LineItemRowProps) {
  const lineTotal = calcLineTotal(item);

  const handleQuantityChange = (value: string) => {
    const num = parseFloat(value);
    onUpdate(item.id, "quantity", isNaN(num) ? 0 : Math.max(0, num));
  };

  const handlePriceChange = (value: string) => {
    const num = parseFloat(value);
    onUpdate(item.id, "unitPrice", isNaN(num) ? 0 : Math.max(0, num));
  };

  return (
    <div className="grid grid-cols-12 gap-2 items-start group">
      {/* Description */}
      <div className="col-span-5">
        <input
          type="text"
          value={item.description}
          onChange={(e) => onUpdate(item.id, "description", e.target.value)}
          placeholder="Item description"
          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm
                     focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                     placeholder:text-gray-300 transition-shadow"
        />
      </div>

      {/* Quantity */}
      <div className="col-span-2">
        <input
          type="number"
          value={item.quantity || ""}
          onChange={(e) => handleQuantityChange(e.target.value)}
          min="0"
          step="1"
          placeholder="1"
          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-right
                     focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                     placeholder:text-gray-300 transition-shadow"
        />
      </div>

      {/* Unit Price */}
      <div className="col-span-2">
        <input
          type="number"
          value={item.unitPrice || ""}
          onChange={(e) => handlePriceChange(e.target.value)}
          min="0"
          step="0.01"
          placeholder="0.00"
          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-right
                     focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                     placeholder:text-gray-300 transition-shadow"
        />
      </div>

      {/* Total */}
      <div className="col-span-2 flex items-center justify-end h-[38px]">
        <span className="text-sm font-medium text-gray-700">
          {formatCurrency(lineTotal, currency)}
        </span>
      </div>

      {/* Delete */}
      <div className="col-span-1 flex items-center justify-center h-[38px]">
        <button
          type="button"
          onClick={() => onRemove(item.id)}
          disabled={!canDelete}
          className="p-1 text-gray-300 hover:text-red-500 disabled:opacity-30
                     disabled:cursor-not-allowed transition-colors opacity-0
                     group-hover:opacity-100 focus:opacity-100"
          title="Remove item"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
