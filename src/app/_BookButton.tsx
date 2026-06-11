"use client";
import { Button } from "@/components/core/Button";
import { useBooking } from "@/components/booking/BookingContext";

export function BookButton() {
  const { openBooking } = useBooking();
  return <Button size="lg" onClick={() => openBooking()}>Book a service</Button>;
}
