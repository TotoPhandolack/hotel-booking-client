"use client";

import { useState } from "react";
import { CalendarDays } from "lucide-react";
import { format } from "date-fns";
import type { DateRange } from "react-day-picker";
import DateRangePicker from "@/components/dateRangePicker";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export default function CheckInOutDate({
  compact = false,
}: {
  compact?: boolean;
}) {
  const [range, setRange] = useState<DateRange | undefined>();
  const [active, setActive] = useState<string | null>(null);
  return (
    <>
      {(compact
        ? [{ key: "from" as const, label: "Stay" }]
        : [
            { key: "from" as const, label: "Check in" },
            { key: "to" as const, label: "Check out" },
          ]
      ).map(({ key, label }) => (
        <Popover
          key={key}
          open={active === key}
          onOpenChange={(open) => setActive(open ? key : null)}
        >
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              aria-label={`Choose ${label.toLowerCase()} dates`}
              className="search-field"
            >
              {compact ? (
                <span className="truncate">
                  {range?.from
                    ? `${format(range.from, "dd MMM")}${range.to ? ` – ${format(range.to, "dd MMM")}` : ""}`
                    : "Anytime"}
                </span>
              ) : (
                <>
                  <span className="flex items-center gap-2 font-semibold">
                    <CalendarDays className="h-4 w-4 text-primary" />
                    {label}
                  </span>
                  <span className="font-normal text-muted-foreground">
                    {range?.[key]
                      ? format(range[key]!, "dd MMM yyyy")
                      : "Add dates"}
                  </span>
                </>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent
            align="center"
            className="w-auto max-w-[calc(100vw-2rem)] max-h-[min(32rem,var(--radix-popover-content-available-height))] overflow-y-auto p-1"
          >
            <span className="sr-only">Choose your stay dates</span>
            <DateRangePicker value={range} onChange={setRange} />
            <div className="flex justify-between border-t p-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setRange(undefined)}
              >
                Clear dates
              </Button>
              <Button size="sm" onClick={() => setActive(null)}>
                Done
              </Button>
            </div>
          </PopoverContent>
        </Popover>
      ))}
    </>
  );
}
