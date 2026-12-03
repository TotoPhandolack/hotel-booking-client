"use client";

import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

import React, { useState, useEffect } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { room_data } from "@/public/Assets/assets";
import Image from "next/image";
import BrandLogo from "@/components/BrandLogo";
import Link from "next/link";
import { FaRegUser } from "react-icons/fa";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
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

  const confirmButtonRef = React.useRef<HTMLButtonElement>(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [confirmation, setConfirmation] = useState<string | null>(null);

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
        <Button asChild variant="default">
          <Link href="/">Return to Home</Link>
        </Button>
      </div>
    );
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNextStep = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (!event.currentTarget.form?.reportValidity()) return;
    setCurrentStep(currentStep + 1);
  };

  const handlePrevStep = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setConfirmation(String(Math.floor(Math.random() * 10000000)));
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
      <Dialog
        open={confirmation !== null}
        onOpenChange={(open) => {
          if (!open) setConfirmation(null);
        }}
      >
        <DialogContent
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            confirmButtonRef.current?.focus();
          }}
        >
          <DialogHeader>
            <DialogTitle>Booking preview complete</DialogTitle>
            <DialogDescription>
              This is a demo confirmation. No reservation or payment has been
              processed. Reference: {confirmation}.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button onClick={() => router.push("/")}>Return home</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <div className="mb-8 border-b border-border pb-4">
        <BrandLogo />
      </div>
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
              <Card className="bg-card p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-semibold mb-4">
                  Guest Information
                </h2>

                <div className="mb-4">
                  <Label
                    htmlFor="booking-full-name"
                    className="block text-sm font-medium text-foreground mb-1"
                  >
                    Full Name
                  </Label>
                  <Input
                    id="booking-full-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full p-2 border border-input rounded-md"
                    required
                  />
                </div>

                <div className="mb-4">
                  <Label
                    htmlFor="booking-email-address"
                    className="block text-sm font-medium text-foreground mb-1"
                  >
                    Email Address
                  </Label>
                  <Input
                    id="booking-email-address"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full p-2 border border-input rounded-md"
                    required
                  />
                </div>

                <div className="mb-4">
                  <Label
                    htmlFor="booking-phone-number"
                    className="block text-sm font-medium text-foreground mb-1"
                  >
                    Phone Number
                  </Label>
                  <Input
                    id="booking-phone-number"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full p-2 border border-input rounded-md"
                    required
                  />
                </div>

                <div className="flex justify-between mt-6">
                  <Button asChild variant="outline">
                    <Link href={`/roomDetail/${bookingId}`}>Back</Link>
                  </Button>
                  <Button
                    type="button"
                    onClick={handleNextStep}
                    className="bg-primary text-white px-6 py-2 rounded-md hover:bg-primary/90"
                  >
                    Continue
                  </Button>
                </div>
              </Card>
            )}

            {/* Step 2: Payment */}
            {currentStep === 2 && (
              <Card className="bg-card p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-semibold mb-4">Payment Details</h2>

                <div className="mb-4">
                  <Label
                    id="payment-method-label"
                    className="block text-sm font-medium text-foreground mb-1"
                  >
                    Payment Method
                  </Label>
                  <RadioGroup
                    aria-labelledby="payment-method-label"
                    value={formData.paymentMethod}
                    onValueChange={(value) =>
                      setFormData((prev) => ({ ...prev, paymentMethod: value }))
                    }
                    className="flex flex-wrap gap-5"
                  >
                    <div className="flex items-center gap-2">
                      <RadioGroupItem value="credit" id="payment-credit" />
                      <Label htmlFor="payment-credit">Credit Card</Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <RadioGroupItem value="paypal" id="payment-paypal" />
                      <Label htmlFor="payment-paypal">PayPal</Label>
                    </div>
                  </RadioGroup>
                </div>

                {formData.paymentMethod === "credit" && (
                  <>
                    <div className="mb-4">
                      <Label
                        htmlFor="booking-card-number"
                        className="block text-sm font-medium text-foreground mb-1"
                      >
                        Card Number
                      </Label>
                      <Input
                        id="booking-card-number"
                        type="text"
                        placeholder="1234 5678 9012 3456"
                        className="w-full p-2 border border-input rounded-md"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <Label
                          htmlFor="booking-expiration-date"
                          className="block text-sm font-medium text-foreground mb-1"
                        >
                          Expiration Date
                        </Label>
                        <Input
                          id="booking-expiration-date"
                          type="text"
                          placeholder="MM/YY"
                          className="w-full p-2 border border-input rounded-md"
                          required
                        />
                      </div>
                      <div>
                        <Label
                          htmlFor="booking-cvc"
                          className="block text-sm font-medium text-foreground mb-1"
                        >
                          CVC
                        </Label>
                        <Input
                          id="booking-cvc"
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
                  <Button
                    type="button"
                    onClick={handlePrevStep}
                    className="bg-card border-2 border-primary text-foreground px-6 py-2 rounded-md hover:bg-secondary"
                  >
                    Back
                  </Button>
                  <Button
                    ref={confirmButtonRef}
                    type="submit"
                    className="bg-primary text-white px-6 py-2 rounded-md hover:bg-primary/90"
                  >
                    Confirm Booking
                  </Button>
                </div>
              </Card>
            )}
          </form>
        </div>

        {/* Booking Summary */}
        <div className="lg:col-span-1">
          <Card className="bg-card p-6 rounded-lg shadow-md sticky top-8">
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
          </Card>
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
