"use client";

import React from "react";
import { room_data } from "@/public/Assets/assets";
import Image from "next/image";
import { CiHeart } from "react-icons/ci";
import ScrollProgress from "@/components/scrollToSection";
import Link from "next/link";
import { TurnCateText } from "@/components/truncateText";

const CardDisplay = ({ layout }: { layout: string }) => {
  return (
    <div className="relative">
      <div
        className={`my-10 cursor-pointer gap-6 transition-all duration-300 ${
          layout === "grid"
            ? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
            : "flex flex-col"
        }`}
      >
        {room_data.map((room) => (
          <Link href={`/roomDetail/${room.id}`} key={room.id} target="_blank">
            <div
              className={`bg-white p-4 rounded-md shadow-sm ${
                layout === "list" ? "flex items-center gap-4" : ""
              }`}
            >
              {/* Room Image */}
              <div
                className={`relative ${
                  layout === "list" ? "w-48 h-32" : "w-full h-[15rem]"
                }`}
              >
                <Image
                  src={room.image}
                  alt={room.title}
                  layout="fill"
                  objectFit="cover"
                  className="rounded-md"
                />
                <div className="absolute w-full flex items-center justify-between mt-3">
                  <div
                    className="relative"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <CiHeart className="mx-2 text-2xl p-1 bg-white rounded-full" />
                  </div>
                </div>
              </div>

              {/* Room Details */}
              <div
                className={`mt-3 mb-5 ${
                  layout === "list"
                    ? " flex-1 space-y-2"
                    : "flex flex-col justify-start"
                }`}
              >
                <h3
                  className={`text-sm font-semibold ${
                    layout === "list" ? "text-xl" : ""
                  }`}
                >
                  {room.title}
                </h3>
                <p className="text-xs text-gray-600">
                  {TurnCateText(room.description, 80)}
                </p>
              </div>

              {/* Price & Rating */}
              <div
                className={`flex justify-between items-center ${
                  layout === "list" ? "text-2xl flex flex-col" : ""
                }`}
              >
                <span className="my-1.5 text-sm font-semibold">
                  ₭ {room.price}
                </span>
                <span className="text-xs font-semibold flex items-center text-yellow-500 gap-1">
                  4.5
                  <Image src={room.ratting} alt="" width={12} height={12} />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Scroll-To-Top Button */}
      <ScrollProgress />
    </div>
  );
};

export default CardDisplay;
