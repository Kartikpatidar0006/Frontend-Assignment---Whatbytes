"use client";

import { useId } from "react";
import { Minus, Plus } from "lucide-react";

interface QuantitySelectorProps {
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  label: string;
}

export default function QuantitySelector({
  value,
  onChange,
  min,
  max,
  label,
}: QuantitySelectorProps) {
  const inputId = useId();
  const controlLabel = `${label.charAt(0).toLowerCase()}${label.slice(1)}`;

  const clampValue = (quantity: number) =>
    Math.min(max, Math.max(min, Math.floor(quantity)));

  const handleInputChange = (inputValue: string) => {
    if (inputValue === "") {
      onChange(min);
      return;
    }

    const quantity = Number(inputValue);
    if (Number.isFinite(quantity)) {
      onChange(clampValue(quantity));
    }
  };

  return (
    <div className="inline-flex items-center overflow-hidden rounded-lg border border-gray-300">
      <button
        aria-label={`Decrease ${controlLabel}`}
        className="flex size-11 items-center justify-center text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:text-gray-300"
        disabled={value <= min}
        onClick={() => onChange(clampValue(value - 1))}
        type="button"
      >
        <Minus aria-hidden="true" className="size-4" />
      </button>
      <label className="sr-only" htmlFor={inputId}>
        {label}
      </label>
      <input
        className="h-11 w-14 border-x border-gray-300 text-center font-medium text-gray-900 focus:outline-none"
        id={inputId}
        inputMode="numeric"
        max={max}
        min={min}
        onChange={(event) => handleInputChange(event.target.value)}
        step={1}
        type="number"
        value={value}
      />
      <button
        aria-label={`Increase ${controlLabel}`}
        className="flex size-11 items-center justify-center text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:text-gray-300"
        disabled={value >= max}
        onClick={() => onChange(clampValue(value + 1))}
        type="button"
      >
        <Plus aria-hidden="true" className="size-4" />
      </button>
    </div>
  );
}
