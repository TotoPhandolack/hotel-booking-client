"use client";

import { useState } from "react";
import { assets } from "@/public/Assets/assets";
import Image from "next/image";
import Link from "next/link";
import { Menu, UserRound } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import SearchBar from "@/components/ui/SearchBar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu";

export default function Header() {
  const [language, setLanguage] = useState("en");
  return (
    <header
      id="header"
      className="relative z-20 border-b border-border bg-card"
    >
      <div className="page-shell">
        <div className="flex items-center justify-between gap-4 py-3">
          <BrandLogo />
          <div className="flex items-center gap-4 sm:gap-7">
            <span className="hidden text-xs uppercase tracking-[0.2em] text-muted-foreground lg:block">
              Luang Prabang · Laos
            </span>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Choose language"
                  className="rounded-full"
                >
                  <Image
                    src={language === "en" ? assets.engFlag : assets.laoFlag}
                    alt={language === "en" ? "English" : "Lao"}
                    className="h-7 w-7 rounded-full object-cover"
                  />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuLabel>Language</DropdownMenuLabel>
                <DropdownMenuRadioGroup
                  value={language}
                  onValueChange={setLanguage}
                >
                  <DropdownMenuRadioItem value="en">
                    English (US)
                  </DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="lo">
                    Lao (LA)
                  </DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  aria-label="Open account menu"
                  className="gap-3 rounded-full px-4 text-primary"
                >
                  <Menu size={20} />
                  <UserRound size={20} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem asChild>
                  <Link href="/Login">Login</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                {["Register", "Dashboard", "Setting", "Earning"].map((item) => (
                  <DropdownMenuItem key={item} disabled>
                    {item}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
        <div className="pb-8 pt-1 text-center sm:pb-10">
          <p className="brand-eyebrow mb-3">Khongkham Guest House</p>
          <h1 className="mb-7 text-3xl sm:text-4xl">
            A warm welcome. A peaceful stay.
          </h1>
          <SearchBar />
        </div>
      </div>
    </header>
  );
}
