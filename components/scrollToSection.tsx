"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { Button } from "@/components/ui/button";
import { FaArrowUp } from "react-icons/fa6";

gsap.registerPlugin(ScrollToPlugin);

export default function ScrollProgress() {
  const progressRef = useRef<SVGPathElement | null>(null);
  const [scrolling, setScrolling] = useState(false);

  useEffect(() => {
    if (!progressRef.current) return;
    const path = progressRef.current;
    const pathLength = path.getTotalLength();
    path.style.strokeDasharray = `${pathLength} ${pathLength}`;
    path.style.strokeDashoffset = String(pathLength);

    const updateProgress = () => {
      const scrollY = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const progress = pathLength - (scrollY * pathLength) / height;
      path.style.strokeDashoffset = String(progress);

      setScrolling(scrollY > 50);
    };

    window.addEventListener("scroll", updateProgress);
    updateProgress();

    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  const scrollToTop = () => {
    gsap.to(window, {
      duration: 0.55,
      scrollTo: { y: 0 },
      ease: "power2.inOut",
    });
  };

  return (
    <>
      <Button
        variant="outline"
        size="icon"
        aria-label="Back to top"
        className={`cursor-pointer fixed bottom-8 right-8 h-12 w-12 flex items-center justify-center bg-card rounded-full shadow-lg transition-all duration-200 ${
          scrolling
            ? "opacity-100 visible translate-y-0"
            : "opacity-0 invisible translate-y-4"
        }`}
        onClick={scrollToTop}
      >
        <FaArrowUp className="absolute" />

        <svg className="progress-circle w-10 h-10" viewBox="-1 -1 102 102">
          <path
            ref={progressRef}
            d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98"
            className="stroke-primary stroke-[4] fill-none"
          />
        </svg>
      </Button>
    </>
  );
}
