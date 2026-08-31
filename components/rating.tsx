"use client";

import { Star } from "lucide-react";
import { useState } from "react";

const ratings = [1, 2, 3, 4, 5];

type RatingProps = {
  value?: number | null;
  onChange?: (value: number | null) => void;
  name?: string;
  className?: string;
  disabled?: boolean;
};

export function Rating({
  value,
  onChange,
  name = "rating",
  className,
  disabled = false,
}: RatingProps) {
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);

  return (
    <fieldset
      disabled={disabled}
      className={`flex gap-1 ${disabled ? "opacity-50" : ""} ${className ?? ""}`}
      onMouseLeave={() => setHoveredRating(null)}
    >
      <legend className="sr-only">Rating</legend>

      {ratings.map((rating) => {
        const activeRating = hoveredRating ?? value;
        const isSelected = activeRating != null && rating <= activeRating;

        return (
          <label
            key={rating}
            className="cursor-pointer rounded-sm focus-within:ring-2 focus-within:ring-ring disabled:cursor-not-allowed"
            onMouseEnter={() => !disabled && setHoveredRating(rating)}
          >
            <input
              type="radio"
              name={name}
              value={rating}
              checked={value === rating}
              disabled={disabled}
              onClick={(event) => {
                event.preventDefault();
                onChange?.(value === rating ? null : rating);
              }}
              readOnly
              className="sr-only"
            />

            <Star
              className={`size-3 ${
                isSelected ? "text-yellow-500" : "text-muted-foreground"
              }`}
              fill={isSelected ? "currentColor" : "none"}
            />
          </label>
        );
      })}
    </fieldset>
  );
}
