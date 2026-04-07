"use client";

import { Toaster } from "react-hot-toast";

export function Providers({ children }) {
  return (
    <>
      {children}
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            borderRadius: "18px",
            background: "#12332b",
            color: "#fffdf8"
          }
        }}
      />
    </>
  );
}
