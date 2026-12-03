"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export default function StarRating({
  totalStars = 5,
}: {
  totalStars?: number;
}) {
  const [rating, setRating] = useState("");
  return (
    <div className="mt-5 flex items-center gap-2">
      <ToggleGroup
        type="single"
        aria-label="Rate this room"
        value={rating}
        onValueChange={setRating}
      >
        {Array.from({ length: totalStars }, (_, index) => index + 1).map(
          (value) => (
            <ToggleGroupItem
              key={value}
              value={String(value)}
              aria-label={`Rate ${value} out of ${totalStars}`}
              className="h-8 w-8 p-1"
            >
              <Star
                className={`h-5 w-5 ${value <= Number(rating) ? "fill-primary text-primary" : "text-muted-foreground"}`}
              />
            </ToggleGroupItem>
          ),
        )}
      </ToggleGroup>
      <span className="text-sm" aria-live="polite">
        ({Number(rating)} / {totalStars})
      </span>
    </div>
  );
}
