"use client";
import React from "react";
import { PayPalScriptProvider } from "@paypal/react-paypal-js";

export default function PayPalProvider({ children }: { children: React.ReactNode }) {
  const initialOptions = {
    clientId: "AXCJl25cXrbSRdZsg0SJs8Wt6lz05G4_F1CR3N_MH1bksJiffkMI5ra1clgsnhbKMDPENT4MlDcZkbtj",
    currency: "USD",
    intent: "capture",
  };

  return (
    <PayPalScriptProvider options={initialOptions}>
      {children}
    </PayPalScriptProvider>
  );
}
