"use client";
import useDropdowns from "@/components/useDropdown";
import { assets } from "@/public/Assets/assets";
import Image from "next/image";
import React, { useState } from "react";
import { IoPeopleOutline } from "react-icons/io5";
import { CiCirclePlus, CiCircleMinus } from "react-icons/ci";

const Guest = () => {
  const { isGuest, toggleGuest } = useDropdowns();
  const [adult, setAdult] = useState(0);
  const [children, setChildren] = useState(0);
  const totalGuest = adult + children;

  return (
    <>
      <div
        onClick={toggleGuest}
        className="w-1/4 px-6 py-3 rounded-r-full cursor-pointer hover:bg-secondary relative flex items-center before:content-[''] before:absolute before:left-0 before:top-1/2 before:h-3/4 before:w-[1px] before:bg-secondary before:-translate-y-1/2"
      >
        <div className="flex-grow">
          <div className="flex items-center">
            <IoPeopleOutline className="text-xl mx-1" />
            <p className="text-foreground font-bold">Guests</p>
          </div>

          <input
            type="text"
            placeholder="Add guests"
            value={totalGuest > 0 ? `Guests: ${totalGuest}` : `Add Guests`}
            readOnly
            className={`bg-transparent border-none focus:outline-none text-sm w-full mt-1.5 ${
              totalGuest ? "text-foreground" : "text-muted-foreground"
            }`}
          />
        </div>
        <span className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-primary text-white text-xs p-3 rounded-full">
          <Image src={assets.searchLight} alt="" className="h-auto w-5" />
        </span>

        {isGuest && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute left-0 -bottom-[10.1rem] mt-7 w-[18rem] px-5 py-3 bg-card border border-border rounded-lg shadow-lg"
          >
            <p className="text-sm font-semibold flex justify-start">
              How many people you stay with ?
            </p>
            <ul className="py-2">
              <li className="px-4 py-2 hover:bg-secondary cursor-pointer font-semibold text-foreground border-b border-border">
                <div className="flex justify-between items-center">
                  <CiCirclePlus
                    className="text-2xl cursor-pointer"
                    onClick={() => setAdult(adult + 1)}
                  />
                  <p className="text-sm">
                    Adult: <span>{adult}</span>
                  </p>
                  <CiCircleMinus
                    className="text-2xl cursor-pointer"
                    onClick={() => setAdult(Math.max(1, adult - 1))}
                  />
                </div>
              </li>
              <li className="px-4 py-2 hover:bg-secondary cursor-pointer font-semibold text-foreground border-b border-border">
                <div className="flex justify-between items-center">
                  <CiCirclePlus
                    className="text-2xl cursor-pointer"
                    onClick={() => setChildren(children + 1)}
                  />
                  <p className="text-sm">
                    Children: <span>{children}</span>
                  </p>
                  <CiCircleMinus
                    className="text-2xl cursor-pointer"
                    onClick={() => setChildren(Math.max(0, children - 1))}
                  />
                </div>
              </li>
            </ul>
          </div>
        )}
      </div>
    </>
  );
};

export default Guest;
