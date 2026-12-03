"use client";

import { Grid2X2, List } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export default function LayoutSwitcher({
  layout,
  setLayout,
}: {
  layout: string;
  setLayout: (layout: string) => void;
}) {
  return (
    <ToggleGroup
      type="single"
      variant="outline"
      value={layout}
      onValueChange={(value) => {
        if (value) setLayout(value);
      }}
      aria-label="Room layout"
    >
      <ToggleGroupItem value="grid" aria-label="Grid view">
        <Grid2X2 className="h-4 w-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="list" aria-label="List view">
        <List className="h-4 w-4" />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
