"use client";
import { useState } from "react";
import CardDisplay from "@/components/ui/CardDisplay";
import LayoutSwitcher from "@/components/LayoutSwitcher";

const Cards = () => {
  const [layout, setLayout] = useState("grid"); // ตั้งค่าเริ่มต้นเป็น grid

  return (
    <div
      id="rooms"
      className="page-shell scroll-mt-36 md:scroll-mt-28 py-10 text-start"
    >
      <div className="flex justify-between">
        <h2 className="text-3xl font-normal text-foreground">
          Select your room{" "}
        </h2>
        {/* ส่ง setLayout ไปให้ LayoutSwitcher */}
        <LayoutSwitcher layout={layout} setLayout={setLayout} />
      </div>
      {/* ส่ง layout ไปให้ CardDisplay */}
      <CardDisplay layout={layout} />
    </div>
  );
};

export default Cards;
