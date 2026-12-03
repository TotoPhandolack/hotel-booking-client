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
      <div
        className="w-1/4 px-6 py-3 cursor-pointer hover:bg-secondary relative group-h"
        onClick={toggleCheckIn}
      >
        <div className="absolute left-0 top-1/2 h-3/4 border-l border-border transform -translate-y-1/2"></div>
        <div className="flex items-center">
          <CiCalendarDate className="text-xl mx-1" />
          <p className="text-foreground font-bold">Check in</p>
        </div>
        <input
          type="text"
          value={checkInDate ? checkInDate : "Add dates"}
          readOnly
          className={`bg-transparent border-none cursor-pointer focus:outline-none text-sm w-full mt-1 ${
            checkInDate ? "text-foreground" : "text-muted-foreground"
          }`}
        />
      </div>

      {isCheckIn && (
        <div className="absolute left-0 top-full z-30 mt-3 bg-card border border-input rounded-lg shadow-md p-2">
          <DateRangePicker onDateChange={handleDateChange} />
        </div>
      )}

      {/* DROP DOWN - CHECKOUT */}
      <div
        className="w-1/4 px-6 py-3 cursor-pointer hover:bg-secondary relative group-h"
        onClick={toggleCheckIn}
      >
        <div className="absolute left-0 top-1/2 h-3/4 border-l border-border transform -translate-y-1/2"></div>
        <div className="flex items-center">
          <CiCalendar className="text-xl mx-1" />
          <p className="text-foreground font-bold">Check Out</p>
        </div>
        <input
          type="text"
          value={checkOutDate ? checkOutDate : "Add dates"}
          readOnly
          className={`bg-transparent border-none cursor-pointer focus:outline-none text-sm w-full mt-1 ${
            checkOutDate ? "text-foreground" : "text-muted-foreground"
          }`}
        />
      </div>
    </>
  );
};

export default CheckInOutDate;
