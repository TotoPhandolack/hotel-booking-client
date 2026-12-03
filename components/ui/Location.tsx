"use client";

import { useState } from "react";
import { MapPin, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from "@/components/ui/command";

const destinations = [
  { city: "New York", country: "USA" },
  { city: "Vang Vieng", country: "Laos" },
  { city: "New Delhi", country: "India" },
  { city: "Luang Prabang", country: "Laos" },
];

export default function Location({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const [location, setLocation] = useState("");
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          role="combobox"
          aria-label="Choose destination"
          aria-expanded={open}
          className="search-field"
        >
          {compact ? (
            <span className="flex min-w-0 items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-primary" />
              <span className="truncate">{location || "Anywhere"}</span>
            </span>
          ) : (
            <>
              <span className="flex items-center gap-2 font-semibold">
                <MapPin className="h-4 w-4 text-primary" />
                Location
              </span>
              <span className="block w-full truncate font-normal text-muted-foreground">
                {location || "Where are you going?"}
              </span>
            </>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="w-[min(20rem,calc(100vw-2.5rem))] p-0"
      >
        <Command>
          <CommandInput placeholder="Search destinations…" />
          <CommandList>
            <CommandEmpty>No destination found.</CommandEmpty>
            <CommandGroup heading="Destinations">
              {destinations.map(({ city, country }) => (
                <CommandItem
                  key={city}
                  value={`${city} ${country}`}
                  onSelect={() => {
                    setLocation(city);
                    setOpen(false);
                  }}
                >
                  <MapPin className="mr-2 h-4 w-4 text-primary" />
                  <span className="flex-1">
                    {city}
                    <span className="ml-2 text-muted-foreground">
                      {country}
                    </span>
                  </span>
                  {location === city && <Check className="h-4 w-4" />}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
