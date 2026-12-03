"use client";
import { useState } from "react";
import CardDisplay from "@/components/ui/CardDisplay";
import LayoutSwitcher from "@/components/LayoutSwitcher";

const Cards = () => {
  const [layout, setLayout] = useState("grid"); // ตั้งค่าเริ่มต้นเป็น grid

  return (
    <div className="container mx-auto max-w-[1320px] py-10 text-start">
      <div className="flex justify-between">
        <h2 className="text-[1.5rem] font-semibold text-black">
          Select your room{" "}
        </h2>
        {/* ส่ง setLayout ไปให้ LayoutSwitcher */}
        <LayoutSwitcher setLayout={setLayout} />
      </div>
      {/* ส่ง layout ไปให้ CardDisplay */}
      <CardDisplay layout={layout} />
    </div>
  );
};

export default Cards;
