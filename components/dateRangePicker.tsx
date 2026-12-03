"use client";

import { Calendar } from "@/components/ui/calendar";
import type { DateRange } from "react-day-picker";
import { startOfDay } from "date-fns";

export interface DateRangePickerProps {
  value: DateRange | undefined;
  onChange: (range: DateRange | undefined) => void;
}

export default function DateRangePicker({
  value,
  onChange,
}: DateRangePickerProps) {
  return (
    <Calendar
      mode="range"
      selected={value}
      onSelect={onChange}
      min={1}
      disabled={{ before: startOfDay(new Date()) }}
      numberOfMonths={2}
      className="rounded-xl"
      classNames={{ months: "flex flex-col gap-4 sm:flex-row" }}
    />
  );
}
