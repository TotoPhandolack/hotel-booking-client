"use client";

import { useState } from "react";
import { DateRange, RangeKeyDict } from "react-date-range"; // ✅ นำเข้า RangeKeyDict
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";

interface DateRangePickerProps {
  onDateChange: (startDate: string, endDate: string) => void;
}

const DateRangePicker: React.FC<DateRangePickerProps> = ({ onDateChange }) => {
  const [state, setState] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
  ]);

  const handleSelect = (ranges: RangeKeyDict) => {
    const selectedRange = ranges.selection;

    // ✅ ป้องกัน undefined โดยกำหนดค่าเริ่มต้นให้กับ startDate, endDate และ key
    const startDate = selectedRange.startDate ?? new Date();
    const endDate = selectedRange.endDate ?? new Date();
    const key = selectedRange.key ?? "selection"; // ถ้า key เป็น undefined ให้ใช้ "selection"

    setState([{ startDate, endDate, key }]); // ✅ ใช้ค่าที่แน่ใจว่าเป็น string
    onDateChange(
      startDate.toLocaleDateString("en-GB"),
      endDate.toLocaleDateString("en-GB")
    );
  };

  return (
    <div className="p-4">
      <DateRange
        onChange={handleSelect}
        moveRangeOnFirstSelection={false}
        months={2}
        ranges={state}
        rangeColors={["#986D07"]}
        direction="horizontal"
        showDateDisplay={false}
      />
    </div>
  );
};

export default DateRangePicker;
