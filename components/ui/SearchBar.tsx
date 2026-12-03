"use client";

import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import CheckInOutDate from "./CheckIn-CheckOut";
import Guest from "./Guest";
import Location from "./Location";

export default function SearchBar() {
  return (
    <div className="flex justify-center text-left">
      <div className="search-panel">
        <Location />
        <CheckInOutDate />
        <Guest />
        <Button
          type="button"
          size="icon"
          className="search-action rounded-full"
          aria-label="Browse rooms"
          onClick={() =>
            document
              .getElementById("rooms")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        >
          <Search />
        </Button>
      </div>
    </div>
  );
}
