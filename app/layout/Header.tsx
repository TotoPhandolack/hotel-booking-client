"use client";

import useDropdowns from "@/components/useDropdown";
import { assets } from "@/public/Assets/assets";
import Image from "next/image";
import Link from "next/link";
import { Menu, UserRound } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import SearchBar from "@/components/ui/SearchBar";

export default function Header() {
  const { isLanguageOpen, isUserOpen, toggleLanguageDropdown, toggleUserDropdown } = useDropdowns();
  return (
    <header id="header" className="relative z-20 border-b border-border bg-card">
      <div className="page-shell">
        <div className="flex items-center justify-between gap-4 py-3">
          <BrandLogo />
          <div className="flex items-center gap-4 sm:gap-7">
            <span className="hidden text-xs uppercase tracking-[0.2em] text-muted-foreground lg:block">Luang Prabang · Laos</span>
            <div className="relative">
              <button type="button" onClick={toggleLanguageDropdown} aria-label="Choose language" aria-expanded={isLanguageOpen} className="rounded-full p-1.5 hover:bg-secondary">
                <Image src={assets.engFlag} alt="English" className="h-7 w-7 rounded-full" />
              </button>
              {isLanguageOpen && <div className="brand-panel absolute right-0 top-full mt-3 w-44 p-2 text-sm">
                <div className="flex items-center gap-3 rounded-lg px-3 py-2"><Image src={assets.laoFlag} alt="" className="h-6 w-6 rounded-full object-cover" />Laos (LA)</div>
                <div className="flex items-center gap-3 rounded-lg bg-secondary px-3 py-2"><Image src={assets.engFlag} alt="" className="h-6 w-6 rounded-full" />English (US)</div>
              </div>}
            </div>
            <div className="relative">
              <button type="button" onClick={toggleUserDropdown} aria-label="Open account menu" aria-expanded={isUserOpen} className="flex items-center gap-3 rounded-full border border-border px-4 py-2.5 text-primary transition-colors hover:bg-secondary">
                <Menu size={20} /><UserRound size={20} />
              </button>
              {isUserOpen && <div className="brand-panel absolute right-0 top-full mt-3 w-48 overflow-hidden py-2 text-sm">
                <Link href="/Login" className="block px-5 py-3 font-medium hover:bg-secondary">Login</Link>
                {["Register", "Dashboard", "Setting", "Earning"].map(item => <div key={item} className="px-5 py-2 text-muted-foreground">{item}</div>)}
              </div>}
            </div>
          </div>
        </div>
        <div className="pb-8 pt-1 text-center sm:pb-10">
          <p className="brand-eyebrow mb-3">Khongkham Guest House</p>
          <h1 className="mb-7 text-3xl sm:text-4xl">A warm welcome. A peaceful stay.</h1>
          <SearchBar />
        </div>
      </div>
    </header>
  );
}
