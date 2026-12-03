"use client";

import { useState } from "react";
import { Minus, Plus, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export default function Guest({ compact = false }: { compact?: boolean }) {
  const [adults, setAdults] = useState(0);
  const [children, setChildren] = useState(0);
  const total = adults + children;
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          aria-label="Choose guests"
          className="search-field"
        >
          {compact ? (
            <span className="truncate">
              {total ? `${total} guest${total === 1 ? "" : "s"}` : "Add guests"}
            </span>
          ) : (
            <>
              <span className="flex items-center gap-2 font-semibold">
                <Users className="h-4 w-4 text-primary" />
                Guests
              </span>
              <span className="font-normal text-muted-foreground">
                {total
                  ? `${total} guest${total === 1 ? "" : "s"}`
                  : "Add guests"}
              </span>
            </>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-[min(20rem,calc(100vw-2.5rem))]">
        <p className="mb-4 font-semibold">Who is joining you?</p>
        {[
          { label: "Adults", value: adults, set: setAdults },
          { label: "Children", value: children, set: setChildren },
        ].map(({ label, value, set }) => (
          <div
            key={label}
            className="flex items-center justify-between gap-4 border-t py-3"
          >
            <span className="text-sm">{label}</span>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 rounded-full"
                aria-label={`Decrease ${label.toLowerCase()}`}
                disabled={value === 0}
                onClick={() => set((v) => Math.max(0, v - 1))}
              >
                <Minus />
              </Button>
              <span className="min-w-5 text-center text-sm" aria-live="polite">
                {value}
              </span>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 rounded-full"
                aria-label={`Increase ${label.toLowerCase()}`}
                onClick={() => set((v) => v + 1)}
              >
                <Plus />
              </Button>
            </div>
          </div>
        ))}
      </PopoverContent>
    </Popover>
  );
}
