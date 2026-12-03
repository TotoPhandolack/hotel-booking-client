"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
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

const animatedHeaderParts = [
  ".brand-logo",
  ".search-panel",
  ".header-actions",
] as const;

type HeaderLayout = {
  height: number;
  parts: { selector: (typeof animatedHeaderParts)[number]; rect: DOMRect }[];
};

function readHeaderLayout(header: HTMLElement): HeaderLayout {
  return {
    height: header.getBoundingClientRect().height,
    parts: animatedHeaderParts.flatMap((selector) => {
      const element = header.querySelector<HTMLElement>(selector);
      return element
        ? [{ selector, rect: element.getBoundingClientRect() }]
        : [];
    }),
  };
}

export default function Header() {
  const [language, setLanguage] = useState("en");
  const [compact, setCompact] = useState(false);
  const [expandedHeight, setExpandedHeight] = useState<number | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const compactRef = useRef(false);
  const previousLayoutRef = useRef<HeaderLayout | null>(null);
  const animationsRef = useRef<Animation[]>([]);
  const animatingRef = useRef(false);

  // Keep the expanded header's space in the page when the fixed bar shrinks.
  useLayoutEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const measure = () => {
      if (header.dataset.compact !== "true" && !animatingRef.current) {
        setExpandedHeight(Math.ceil(header.getBoundingClientRect().height));
      }
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const nextCompact = window.scrollY > 96;
      if (nextCompact === compactRef.current) return;
      const header = headerRef.current;
      if (header) {
        previousLayoutRef.current = readHeaderLayout(header);
        if (nextCompact) {
          const intro = header.querySelector<HTMLElement>(".header-intro");
          if (intro) {
            const headerRect = header.getBoundingClientRect();
            const introRect = intro.getBoundingClientRect();
            header.style.setProperty(
              "--header-intro-top",
              `${introRect.top - headerRect.top}px`,
            );
            header.style.setProperty(
              "--header-intro-left",
              `${introRect.left - headerRect.left}px`,
            );
            header.style.setProperty(
              "--header-intro-width",
              `${introRect.width}px`,
            );
          }
        }
      }
      compactRef.current = nextCompact;
      setCompact(nextCompact);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useLayoutEffect(() => {
    const header = headerRef.current;
    const previous = previousLayoutRef.current;
    previousLayoutRef.current = null;
    animationsRef.current.forEach((animation) => animation.cancel());
    animationsRef.current = [];
    animatingRef.current = false;
    if (!header || !previous) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !header.animate
    ) {
      return;
    }

    const next = readHeaderLayout(header);
    const timing: KeyframeAnimationOptions = {
      duration: 380,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
    };
    animatingRef.current = true;
    const animations = [
      header.animate(
        [{ height: `${previous.height}px` }, { height: `${next.height}px` }],
        timing,
      ),
    ];

    for (const part of previous.parts) {
      const element = header.querySelector<HTMLElement>(part.selector);
      const destination = next.parts.find(
        (item) => item.selector === part.selector,
      )?.rect;
      if (!element || !destination || !destination.width || !destination.height)
        continue;
      const actions = part.selector === ".header-actions";
      const x = actions
        ? part.rect.right - destination.right
        : part.rect.left - destination.left;
      const y = part.rect.top - destination.top;
      const scale = actions
        ? ""
        : ` scale(${part.rect.width / destination.width}, ${part.rect.height / destination.height})`;
      animations.push(
        element.animate(
          [
            {
              transformOrigin: "top left",
              transform: `translate(${x}px, ${y}px)${scale}`,
            },
            { transformOrigin: "top left", transform: "none" },
          ],
          timing,
        ),
      );
    }
    animationsRef.current = animations;
    Promise.all(animations.map((animation) => animation.finished))
      .then(() => {
        if (animationsRef.current !== animations) return;
        animatingRef.current = false;
        if (!compact)
          setExpandedHeight(Math.ceil(header.getBoundingClientRect().height));
      })
      .catch(() => {
        // A reversed scroll cancels the old animation and starts at its current position.
      });
  }, [compact]);

  useEffect(
    () => () =>
      animationsRef.current.forEach((animation) => animation.cancel()),
    [],
  );

  return (
    <div
      style={expandedHeight === null ? undefined : { height: expandedHeight }}
    >
      <header
        ref={headerRef}
        id="header"
        data-compact={compact}
        className={`site-header z-40 border-b border-border bg-card ${expandedHeight === null ? "relative" : "fixed inset-x-0 top-0"} ${compact ? "site-header--compact shadow-sm" : ""}`}
      >
        <div className="page-shell header-shell">
          <div className="header-brand">
            <BrandLogo compact={compact} />
          </div>
          <div className="header-actions">
            <span
              aria-hidden={compact}
              className="header-location hidden text-xs uppercase tracking-[0.2em] text-muted-foreground lg:block"
            >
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
                  <Link href="/login">Login</Link>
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
          <div className="header-intro" aria-hidden={compact}>
            <p className="brand-eyebrow mb-3">Khongkham Guest House</p>
            <h1 className="text-3xl sm:text-4xl">
              A warm welcome. A peaceful stay.
            </h1>
          </div>
          <div className="header-search">
            <SearchBar compact={compact} />
          </div>
        </div>
      </header>
    </div>
  );
}
