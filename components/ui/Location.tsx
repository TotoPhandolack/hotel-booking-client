"use client";

import React, { useState } from "react";
import { MdOutlineAddLocationAlt } from "react-icons/md";
import Image from "next/image";
import { assets } from "@/public/Assets/assets";

const Location = () => {
  const [isSearchLocation, setIsSearchLocation] = useState(false);

  const toggleSearchLocation = () => {
    setIsSearchLocation(!isSearchLocation);
  };

  return (
    <div
      className="relative w-1/3 px-6 py-3 rounded-l-full cursor-pointer hover:bg-secondary group "
      onClick={toggleSearchLocation}
    >
      <div className="flex items-center">
        <MdOutlineAddLocationAlt className="text-xl mx-1" />
        <p className="text-foreground font-bold">Location</p>
      </div>
      <input
        type="text"
        placeholder="Where are you going?"
        className="ml-2 bg-transparent border-none focus:outline-none text-sm w-full mt-1"
      />
      {isSearchLocation && (
        <div className="absolute left-0  mt-7 w-[18rem] px-5 py-3 bg-card border border-border rounded-lg shadow-lg">
          <p className="flex justify-start text-sm font-semibold">
            Your Nearest location
          </p>
          <ul className="py-2">
            <li className="flex justify-start px-4 py-2 hover:bg-secondary cursor-pointer font-semibold text-foreground  border-b border-border">
              <div className="inline-flex items-center">
                <Image
                  src={assets.pin}
                  alt=""
                  className="w-5 h-5.5 rounded-full mr-2"
                />
                <div>
                  <h4 className="text-[15px]">NewYork</h4>
                  <p className="text-[10px]">USA</p>
                </div>
              </div>
            </li>
            <li className="flex justify-start px-4 py-2 hover:bg-secondary cursor-pointer font-semibold text-foreground border-b border-border">
              <div className="inline-flex items-center">
                <Image
                  src={assets.pin}
                  alt=""
                  className="w-5 h-5.5 rounded-full mr-2"
                />
                <div>
                  <h4 className="text-[15px]">VangVieng</h4>
                  <p className="text-[10px]">Laos</p>
                </div>
              </div>
            </li>
            <li className="flex justify-start px-4 py-2 hover:bg-secondary cursor-pointer font-semibold text-foreground border-b border-border">
              <div className="inline-flex items-center">
                <Image
                  src={assets.pin}
                  alt=""
                  className="w-5 h-5.5 rounded-full mr-2"
                />
                <div>
                  <h4 className="text-[15px]">NewDeli</h4>
                  <p className="text-[10px]">India</p>
                </div>
              </div>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Location;
