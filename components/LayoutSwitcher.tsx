"use client";
import { CgLayoutGridSmall, CgLayoutList } from "react-icons/cg";

const LayoutSwitcher = ({
  setLayout,
}: {
  setLayout: (layout: string) => void;
}) => {
  return (
    <div className="flex gap-3">
      {/* ปุ่ม Grid Layout */}
      <CgLayoutGridSmall
        onClick={() => setLayout("grid")}
        className="text-4xl cursor-pointer hover:text-blue-500 transition-colors"
      />

      {/* ปุ่ม List Layout */}
      <CgLayoutList
        onClick={() => setLayout("list")}
        className="text-4xl cursor-pointer hover:text-blue-500 transition-colors"
      />
    </div>
  );
};

export default LayoutSwitcher;
