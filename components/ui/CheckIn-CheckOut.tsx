"use client";

import React, { useState } from "react";
import { CiCalendarDate, CiCalendar } from "react-icons/ci";
import DateRangePicker from "@/components/dateRangePicker";
import useDropdowns from "@/components/useDropdown";

const CheckInOutDate = () => {
  const { isCheckIn, toggleCheckIn } = useDropdowns();
  //   ค่าของวันที่ที่เลือก DateRangePicker
  const [checkInDate, setCheckInDate] = useState<string>("");
  const [checkOutDate, setCheckOutDate] = useState<string>("");

  const handleDateChange = (startDate: string, endDate: string) => {
    setCheckInDate(startDate);
    setCheckOutDate(endDate);
  };

  return (
    <>
      <div></div>
      <div
        className="w-1/4 px-6 py-3 cursor-pointer hover:bg-gray-100 relative group-h"
        onClick={toggleCheckIn}
      >
        <div className="absolute left-0 top-1/2 h-3/4 border-l border-gray-200 transform -translate-y-1/2"></div>
        <div className="flex items-center">
          <CiCalendarDate className="text-xl mx-1" />
          <p className="text-gray-700 font-bold">Check in</p>
        </div>
        <input
          type="text"
          value={checkInDate ? checkInDate : "Add dates"}
          readOnly
          className={`bg-transparent border-none cursor-pointer focus:outline-none text-sm w-full mt-1 ${
            checkInDate ? "text-black" : "text-gray-400"
          }`}
        />
      </div>

      {isCheckIn && (
        <div className="absolute -bottom-[25.5rem] bg-white border border-gray-300 rounded-lg shadow-md p-2">
          <DateRangePicker onDateChange={handleDateChange} />
        </div>
      )}

      {/* DROP DOWN - CHECKOUT */}
      <div
        className="w-1/4 px-6 py-3 cursor-pointer hover:bg-gray-100 relative group-h"
        onClick={toggleCheckIn}
      >
        <div className="absolute left-0 top-1/2 h-3/4 border-l border-gray-200 transform -translate-y-1/2"></div>
        <div className="flex items-center">
          <CiCalendar className="text-xl mx-1" />
          <p className="text-gray-700 font-bold">Check Out</p>
        </div>
        <input
          type="text"
          value={checkOutDate ? checkOutDate : "Add dates"}
          readOnly
          className={`bg-transparent border-none cursor-pointer focus:outline-none text-sm w-full mt-1 ${
            checkOutDate ? "text-black" : "text-gray-400"
          }`}
        />
      </div>
    </>
  );
};

export default CheckInOutDate;
