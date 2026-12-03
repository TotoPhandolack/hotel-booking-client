"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { room_data } from "@/public/Assets/assets";
import Image from "next/image";
import BrandLogo from "@/components/BrandLogo";
import Link from "next/link";
import { FaRegUser } from "react-icons/fa";
import { MdOutlinePayment } from "react-icons/md";

export default function BookingDetail() {
  const router = useRouter();
  const { bookingId } = useParams();
  const searchParams = useSearchParams();

  const room = room_data.find((r) => r.id.toString() === bookingId);

  const [formData, setFormData] = useState({
    checkIn: "",
    checkOut: "",
    guests: 1,
    name: "",
    email: "",
    phone: "",
    paymentMethod: "credit",
  });

  const [currentStep, setCurrentStep] = useState(1);

  // Get parameters from URL on component mount
  useEffect(() => {
    const checkIn = searchParams.get("checkIn") || "";
    const checkOut = searchParams.get("checkOut") || "";
    const guests = searchParams.get("guests") || "1";

    setFormData((prev) => ({
      ...prev,
      checkIn,
      checkOut,
      guests: parseInt(guests),
    }));
  }, [searchParams]);

  if (!room) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <h2 className="text-2xl font-bold mb-4">Room not found</h2>
        <Link
          href="/"
          className="bg-primary text-white px-6 py-2 rounded-md hover:bg-primary/90"
        >
          Return to Home
        </Link>
      </div>
    );
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleNextStep = () => {
    setCurrentStep(currentStep + 1);
  };

  const handlePrevStep = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Here you would typically send the booking data to your backend
    // For now, we'll just show a success message and redirect
    alert(
      "Booking confirmed! Confirmation number: " +
        Math.floor(Math.random() * 10000000)
    );
    router.push("/");
  };

  // Calculate number of nights and total price
  const checkInDate = formData.checkIn ? new Date(formData.checkIn) : null;
  const checkOutDate = formData.checkOut ? new Date(formData.checkOut) : null;

  let numberOfNights = 0;
  if (checkInDate && checkOutDate) {
    const timeDiff = checkOutDate.getTime() - checkInDate.getTime();
    numberOfNights = Math.ceil(timeDiff / (1000 * 3600 * 24));
  }

  const totalPrice = numberOfNights * room.price;

  return (
    <div className="page-shell py-8">
      <div className="mb-8 border-b border-border pb-4"><BrandLogo /></div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Complete Your Booking</h1>
        <p className="text-muted-foreground">
          Just a few more steps to confirm your stay at {room.title}
        </p>
      </div>

      {/* Progress Steps */}
      <div className="flex justify-center mb-10">
        <div className="flex items-center w-full max-w-3xl">
          <div
            className={`flex flex-col items-center ${
              currentStep >= 1 ? "text-foreground" : "text-muted-foreground"
            }`}
          >
            <div
              className={`w-10 h-10 flex items-center justify-center rounded-full ${
                currentStep >= 1 ? "bg-primary text-white" : "bg-secondary"
              }`}
            >
              <FaRegUser className="text-xl" />
            </div>
            <span className="mt-2 text-sm">Guest Info</span>
          </div>
          <div
            className={`flex-1 h-1 ${
              currentStep >= 2 ? "bg-primary" : "bg-secondary"
            }`}
          ></div>
          <div
            className={`flex flex-col items-center ${
              currentStep >= 2 ? "text-foreground" : "text-muted-foreground"
            }`}
          >
            <div
              className={`w-10 h-10 flex items-center justify-center rounded-full ${
                currentStep >= 2 ? "bg-primary text-white" : "bg-secondary"
              }`}
            >
              <MdOutlinePayment className="text-xl" />
            </div>
            <span className="mt-2 text-sm">Payment</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit}>
            {/* Step 1: Guest Information */}
            {currentStep === 1 && (
              <div className="bg-card p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-semibold mb-4">
                  Guest Information
                </h2>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full p-2 border border-input rounded-md"
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full p-2 border border-input rounded-md"
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full p-2 border border-input rounded-md"
                    required
                  />
                </div>

                <div className="flex justify-between mt-6">
                  <Link
                    href={`/roomDetail/${bookingId}`}
                    className="bg-card border-2 border-primary text-foreground px-6 py-2 rounded-md hover:bg-secondary"
                  >
                    Back
                  </Link>
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="bg-primary text-white px-6 py-2 rounded-md hover:bg-primary/90"
                  >
                    Continue
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Payment */}
            {currentStep === 2 && (
              <div className="bg-card p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-semibold mb-4">Payment Details</h2>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Payment Method
                  </label>
                  <div className="flex space-x-4">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="credit"
                        checked={formData.paymentMethod === "credit"}
                        onChange={handleInputChange}
                        className="mr-2"
                      />
                      Credit Card
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="paypal"
                        checked={formData.paymentMethod === "paypal"}
                        onChange={handleInputChange}
                        className="mr-2"
                      />
                      PayPal
                    </label>
                  </div>
                </div>

                {formData.paymentMethod === "credit" && (
                  <>
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-foreground mb-1">
                        Card Number
                      </label>
                      <input
                        type="text"
                        placeholder="1234 5678 9012 3456"
                        className="w-full p-2 border border-input rounded-md"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1">
                          Expiration Date
                        </label>
                        <input
                          type="text"
                          placeholder="MM/YY"
                          className="w-full p-2 border border-input rounded-md"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1">
                          CVC
                        </label>
                        <input
                          type="text"
                          placeholder="123"
                          className="w-full p-2 border border-input rounded-md"
                          required
                        />
                      </div>
                    </div>
                  </>
                )}

                <div className="flex justify-between mt-6">
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="bg-card border-2 border-primary text-foreground px-6 py-2 rounded-md hover:bg-secondary"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="bg-primary text-white px-6 py-2 rounded-md hover:bg-primary/90"
                  >
                    Confirm Booking
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>

        {/* Booking Summary */}
        <div className="lg:col-span-1">
          <div className="bg-card p-6 rounded-lg shadow-md sticky top-8">
            <h2 className="text-xl font-semibold mb-4">Booking Summary</h2>

            <div className="flex items-start mb-4">
              <Image
                src={room.image}
                alt={room.title}
                width={100}
                height={100}
                className="rounded-md mr-4 object-cover"
              />
              <div>
                <h3 className="font-medium">{room.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {room.description.substring(0, 60)}...
                </p>
              </div>
            </div>

            <div className="border-t border-border pt-4 mt-4">
              <div className="flex justify-between mb-2">
                <span>Check-in</span>
                <span>{formatDate(formData.checkIn)}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span>Check-out</span>
                <span>{formatDate(formData.checkOut)}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span>Guests</span>
                <span>{formData.guests}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span>Nights</span>
                <span>{numberOfNights}</span>
              </div>
            </div>

            <div className="border-t border-border pt-4 mt-4">
              <div className="flex justify-between mb-2">
                <span>
                  ₭ {room.price} x {numberOfNights} nights
                </span>
                <span>₭ {totalPrice}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span>Service fee</span>
                <span>₭ {Math.round(totalPrice * 0.1)}</span>
              </div>
              <div className="flex justify-between font-bold text-lg pt-2 border-t border-border mt-2">
                <span>Total</span>
                <span>₭ {Math.round(totalPrice * 1.1)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper function to format date for display
function formatDate(dateString: string) {
  if (!dateString) return "Not selected";

  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
