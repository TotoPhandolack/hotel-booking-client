"use client";

import React, { useState } from "react";
import { room_data } from "@/public/Assets/assets";
import Image from "next/image";
import BrandLogo from "@/components/BrandLogo";
import { notFound, useParams, useRouter } from "next/navigation";
import { TbSunset2 } from "react-icons/tb";
import { IoWifiOutline } from "react-icons/io5";
import { MdOutlineBathroom } from "react-icons/md";
import StarRating from "@/components/starRating";
import { MdOutlineDesk } from "react-icons/md";
import Link from "next/link";
import { PiBowlFood } from "react-icons/pi";
import formatPrice from "@/components/format";

export default function RoomDetail() {
  const router = useRouter();
  const { roomId } = useParams();
  const room = room_data.find((r) => r.id.toString() === roomId);

  const [bookingData, setBookingData] = useState({
    checkIn: "",
    checkOut: "",
    guests: 1,
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setBookingData({
      ...bookingData,
      [name]: value,
    });
  };

  const handleBookNow = () => {
    if (!bookingData.checkIn || !bookingData.checkOut) {
      alert("Please select check-in and check-out dates");
      return;
    }

    const checkIn = new Date(bookingData.checkIn);
    const checkOut = new Date(bookingData.checkOut);

    if (checkOut <= checkIn) {
      alert("Check-out date must be after check-in date");
      return;
    }

    router.push(
      `/bookingDetail/${roomId}?checkIn=${bookingData.checkIn}&checkOut=${bookingData.checkOut}&guests=${bookingData.guests}`
    );
  };

  if (!room) {
    return notFound();
  }

  return (
    <>
      <div className="page-shell py-8">
        <div className="mb-8 border-b border-border pb-4"><BrandLogo /></div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="row-span-2">
            <Image
              src={room.image}
              alt=""
              width={600}
              height={600}
              className="rounded-lg shadow-[0_8px_30px_rgb(0,0,0,0.12)]"
            />

            <div className="flex gap-3.5 mt-3 overflow-x-auto">
              {[1, 2, 3, 4].map((index) => (
                <Image
                  key={index}
                  src={room.image}
                  alt={`Room image ${index}`}
                  width={140}
                  height={140}
                  className={`shadow-[0_8px_30px_rgb(0,0,0,0.12)] ${
                    index === 1
                      ? "rounded-l-lg"
                      : index === 4
                      ? "rounded-r-lg"
                      : ""
                  }`}
                />
              ))}
            </div>
          </div>
          <div className="row-span-3">
            <div className="info pb-5 border-b border-input">
              <h2 className="my-5 text-4xl font-semibold">{room.title}</h2>
              <StarRating totalStars={5} />
              <p className="my-5">{room.description}</p>
            </div>
            <div>
              <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-2xl font-bold">What this place offers</h3>
                  <div className="mt-5 info-left space-y-2">
                    <span className="flex items-center gap-2">
                      <TbSunset2 className="text-4xl" />
                      Sunset view
                    </span>
                    <span className="flex items-center gap-2">
                      <IoWifiOutline className="text-4xl" />
                      Wifi
                    </span>
                    <span className="flex items-center gap-2">
                      <MdOutlineBathroom className="text-4xl" />
                      Bathroom
                    </span>
                    <span className="flex items-center gap-2">
                      <PiBowlFood className="text-4xl" />
                      Breakfast
                    </span>
                    <span className="flex items-center gap-2">
                      <MdOutlineDesk className="text-4xl" />
                      Dedicated workspace
                    </span>
                  </div>
                </div>

                {/* Booking card */}
                <div className="shadow-md w-full border rounded-lg">
                  <div className="m-5">
                    <p className="text-xl font-bold">
                      <span className="font-light">₭</span>{" "}
                      {formatPrice(room.price)}{" "}
                      <span className="text-sm font-light">night</span>
                    </p>

                    <div className="mt-5 border rounded-lg border-primary solid">
                      <div className="grid grid-cols-2">
                        <div className="border-r border-b p-4 border-primary flex flex-col">
                          <span className="text-sm font-semibold">
                            Check In
                          </span>
                          <input
                            type="date"
                            name="checkIn"
                            value={bookingData.checkIn}
                            onChange={handleInputChange}
                            className="text-sm mt-1 outline-none"
                            min={new Date().toISOString().split("T")[0]}
                          />
                        </div>
                        <div className="border-b p-4 border-primary flex flex-col">
                          <span className="text-sm font-semibold">
                            Check Out
                          </span>
                          <input
                            type="date"
                            name="checkOut"
                            value={bookingData.checkOut}
                            onChange={handleInputChange}
                            className="text-sm mt-1 outline-none"
                            min={
                              bookingData.checkIn ||
                              new Date().toISOString().split("T")[0]
                            }
                          />
                        </div>
                      </div>
                      <div className="p-4 border-primary">
                        <div className="flex flex-col">
                          <span className="text-sm font-semibold">Guests</span>
                          <select
                            name="guests"
                            value={bookingData.guests}
                            onChange={handleInputChange}
                            className="text-sm mt-1 outline-none bg-card"
                          >
                            {[1, 2, 3, 4].map((num) => (
                              <option key={num} value={num}>
                                {num} {num === 1 ? "Guest" : "Guests"}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    {bookingData.checkIn && bookingData.checkOut && (
                      <div className="mt-4 border-t border-border pt-4">
                        <div className="flex justify-between mb-2">
                          <span>
                            ₭ {formatPrice(room.price)} x{" "}
                            {calculateNights(
                              bookingData.checkIn,
                              bookingData.checkOut
                            )}{" "}
                            nights
                          </span>
                          <span>
                            ₭{" "}
                            {formatPrice(
                              room.price *
                                calculateNights(
                                  bookingData.checkIn,
                                  bookingData.checkOut
                                )
                            )}
                          </span>
                        </div>
                        <div className="flex justify-between mb-2">
                          <span>Service fee</span>
                          <span>
                            ₭{" "}
                            {formatPrice(
                              Math.round(
                                room.price *
                                  calculateNights(
                                    bookingData.checkIn,
                                    bookingData.checkOut
                                  ) *
                                  0.1
                              )
                            )}
                          </span>
                        </div>
                        <div className="flex justify-between font-bold pt-2 border-t border-border mt-2">
                          <span>Total</span>
                          <span>
                            ₭{" "}
                            {formatPrice(
                              Math.round(
                                room.price *
                                  calculateNights(
                                    bookingData.checkIn,
                                    bookingData.checkOut
                                  ) *
                                  1.1
                              )
                            )}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="flex justify-center gap-4">
                    <Link
                      href="/"
                      className="my-3 ml-5 bg-card border-2 border-solid border-primary rounded-md px-4 py-3 text-foreground transition-all duration-300 hover:text-white hover:bg-primary/90 hover:border-primary"
                    >
                      Back
                    </Link>
                    <button
                      onClick={handleBookNow}
                      className="my-3 mr-5 bg-primary border-2 border-solid border-primary rounded-md px-4 py-3 text-white transition-all duration-300 hover:bg-primary/90 hover:border-primary"
                    >
                      Book now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function calculateNights(checkIn: string, checkOut: string): number {
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const timeDiff = Math.abs(end.getTime() - start.getTime());
  return Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
}
