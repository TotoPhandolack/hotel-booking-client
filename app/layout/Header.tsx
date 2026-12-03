"use client";

import useDropdowns from "@/components/useDropdown";
import { assets } from "@/public/Assets/assets";
import Image from "next/image";
import Link from "next/link";
import SearchBar from "@/components/ui/SearchBar";

const Header = () => {
  const {
    isLanguageOpen,
    isUserOpen,
    toggleLanguageDropdown,
    toggleUserDropdown,
  } = useDropdowns();

  return (
    <section
      id="header"
      className="relative z-10 container mx-auto max-w-[1320px] py-10 text-center grid grid-cols-2 grid-rows-2 h-5rem border-b border-black-200 pb-5"
    >
      <div className="flex justify-start">
        <p className="text-2xl font-bold">LOGO</p>
      </div>

      <div className="flex justify-end items-center">
        {/* LANGUAGE DROPDOWN */}
        <div className="relative">
          <Image
            src={assets.engFlag}
            alt=""
            className="mr-10 w-8 h-8 cursor-pointer rounded-full shadow-[0_3px_10px_rgb(0,0,0,0.2)]"
            onClick={toggleLanguageDropdown}
          />

          {isLanguageOpen && (
            <div className="absolute left-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg">
              <ul className="py-2">
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer font-semibold text-gray-700 text-sm">
                  <div className="flex items-center">
                    <Image
                      src={assets.laoFlag}
                      alt=""
                      className="w-6 h-6 rounded-full mr-2 object-cover"
                    />
                    Laos (LA)
                  </div>
                </li>
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer font-semibold text-gray-700 text-sm">
                  <div className="flex items-center">
                    <Image
                      src={assets.engFlag}
                      alt=""
                      className="w-6 h-6 rounded-full mr-2"
                    />
                    English (US)
                  </div>
                </li>
              </ul>
            </div>
          )}
        </div>

        {/* USER DROPDOWN */}
        <div className="relative">
          <div
            className="flex justify-between items-center border border-black-300 rounded-full px-1 py-2 shadow-[rgba(0,_0,_0,_0.24)_0px_3px_8px] cursor-pointer"
            onClick={toggleUserDropdown}
          >
            <Image src={assets.hambergur} alt="" className="w-5 mx-2" />
            <Image src={assets.user} alt="" className="w-5 mx-2" />
          </div>

          {isUserOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg">
              <ul className="py-2">
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer font-semibold text-gray-700 text-sm">
                  Register
                </li>
                <li>
                  <Link
                    href="/Login"
                    className="block px-4 py-2 hover:bg-gray-100 cursor-pointer font-semibold text-gray-700 text-sm border-b border-gray-100"
                  >
                    Login
                  </Link>
                </li>
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer font-semibold text-gray-700 text-sm">
                  Dashboard
                </li>
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer font-semibold text-gray-700 text-sm">
                  Setting
                </li>
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  Earning
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* SEARCH BAR */}
      <SearchBar />
      {/* SEARCH BAR */}
    </section>
  );
};

export default Header;
