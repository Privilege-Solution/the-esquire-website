"use client";
import { createContext, useContext, useState, ReactNode } from "react";

interface BookingState {
  open: boolean;
  preselectedServiceId?: string;
  openBooking: (serviceId?: string) => void;
  closeBooking: () => void;
}

const BookingContext = createContext<BookingState>(null!);
export const useBooking = () => useContext(BookingContext);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [preselectedServiceId, setPreselectedServiceId] = useState<string | undefined>();

  const openBooking = (serviceId?: string) => {
    setPreselectedServiceId(serviceId);
    setOpen(true);
  };
  const closeBooking = () => {
    setOpen(false);
    setPreselectedServiceId(undefined);
  };

  return (
    <BookingContext.Provider value={{ open, preselectedServiceId, openBooking, closeBooking }}>
      {children}
    </BookingContext.Provider>
  );
}
