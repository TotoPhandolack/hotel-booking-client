"use client";
import { FaFacebook } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <div className="container mx-auto max-w-[1320px] py-5 border-t">
      <div className="p-5 flex justify-between items-center">
        <div>
          <span>{currentYear} Hotel Booking. All Right Reserved</span>
        </div>

        <div className="flex space-x-2">
          <FaFacebook className="text-2xl cursor-pointer" />
          <FaXTwitter className="text-2xl cursor-pointer" />
          <FaInstagram className="text-2xl cursor-pointer" />
        </div>
      </div>
    </div>
  );
};

export default Footer;
