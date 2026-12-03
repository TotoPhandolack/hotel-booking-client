"use client";

import CheckInOutDate from "./CheckIn-CheckOut";
import Guest from "./Guest";
import Location from "./Location";

const SearchBar = () => {
  return (
    <div className="col-span-2 flex justify-center">
      <div className="w-[700px] bg-white shadow-[0_3px_10px_rgb(0,0,0,0.2)] h-[65px] rounded-full flex justify-center text-xs">
        <Location />
        <CheckInOutDate />
        <Guest />
      </div>
    </div>
  );
};

export default SearchBar;
