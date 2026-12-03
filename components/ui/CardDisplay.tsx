"use client";

import { Heart, Star } from "lucide-react";
import { room_data } from "@/public/Assets/assets";
import Image from "next/image";
import ScrollProgress from "@/components/scrollToSection";
import Link from "next/link";
import { TurnCateText } from "@/components/truncateText";
import { Card, CardContent } from "@/components/ui/card";
import { Toggle } from "@/components/ui/toggle";
import formatPrice from "@/components/format";

export default function CardDisplay({ layout }: { layout: string }) {
  return (
    <div className="relative">
      <div
        className={
          layout === "grid"
            ? "my-10 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
            : "my-10 flex flex-col gap-6"
        }
      >
        {room_data.map((room) => (
          <Card
            key={room.id}
            className={`brand-panel overflow-hidden p-3 transition-shadow hover:border-primary/50 hover:shadow-lg ${layout === "list" ? "flex flex-col gap-4 sm:flex-row" : ""}`}
          >
            <div
              className={`relative shrink-0 ${layout === "list" ? "h-48 w-full sm:w-56" : "h-60 w-full"}`}
            >
              <Link
                href={`/roomDetail/${room.id}`}
                aria-label={`View ${room.title}`}
                className="block h-full rounded-xl"
              >
                <Image
                  src={room.image}
                  alt={room.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="rounded-xl object-cover"
                />
              </Link>
              <Toggle
                aria-label={`Save ${room.title}`}
                className="absolute right-2 top-2 h-9 w-9 rounded-full bg-card shadow-sm data-[state=on]:text-primary [&[data-state=on]_svg]:fill-primary"
              >
                <Heart className="h-5 w-5" />
              </Toggle>
            </div>
            <CardContent className="flex flex-1 flex-col p-1 pt-4">
              <Link
                href={`/roomDetail/${room.id}`}
                className="mb-2 rounded-sm hover:text-primary"
              >
                <h3 className="text-lg">{room.title}</h3>
              </Link>
              <p className="mb-5 text-sm text-muted-foreground">
                {TurnCateText(room.description, 80)}
              </p>
              <div className="mt-auto flex items-center justify-between gap-3">
                <span className="text-base font-semibold text-primary">
                  ₭ {formatPrice(room.price)}
                </span>
                <span className="flex items-center gap-1 text-sm text-primary">
                  <Star className="h-3.5 w-3.5 fill-current" />
                  4.5
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <ScrollProgress />
    </div>
  );
}
