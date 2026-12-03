"use client";
import CheckInOutDate from "./CheckIn-CheckOut";
import Guest from "./Guest";
import Location from "./Location";

export default function SearchBar() {
  return <div className="flex justify-center text-left"><div className="search-panel"><Location /><CheckInOutDate /><Guest /></div></div>;
}
