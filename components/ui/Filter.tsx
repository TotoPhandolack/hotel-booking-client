"use client";
import { provinces } from "@/public/Assets/assets";
import Image from "next/image";
import React from "react";
import { FaBed } from "react-icons/fa";

import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const Filter = () => {
  return (
    <div className="page-shell py-6">
      <h2 className="mb-5 text-3xl font-normal">Explore</h2>
      <div className="flex justify-center items-center">
        {/* Wrap the Carousel in a 'group' to track hover state */}
        <Carousel className="w-full max-w-full group relative">
          <CarouselContent className="-ml-1">
            {provinces.map((province) => (
              <CarouselItem
                key={province.id}
                className="pl-1 basis-[180px] sm:basis-[216px]"
              >
                <Card className="rounded-xl bg-transparent shadow-none border-none">
                  <CardContent className="flex flex-col items-center justify-center p-4 cursor-pointer">
                    <div className="relative w-full aspect-square space-y-2">
                      <div>
                        <Image
                          src={province.image}
                          alt={province.title}
                          width={200}
                          height={150}
                          className="aspect-square rounded-xl border border-border object-cover shadow-sm"
                        />
                      </div>

                      <div className="flex flex-col space-y-1.5">
                        <span className="text-sm font-semibold text-wrap text-left">
                          {province.title}
                        </span>
                        <div className="flex items-center text-primary">
                          <FaBed />
                          <span className="ml-2 font-normal text-sm">
                            {province.room_total}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Smooth fade-in effect for navigation buttons */}
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <CarouselPrevious className="absolute -left-3 sm:-left-6 top-[7.5rem] p-6" />
            <CarouselNext className="absolute -right-3 sm:-right-6 top-[7.5rem] p-6" />
          </div>
        </Carousel>
      </div>
    </div>
  );
};

export default Filter;
