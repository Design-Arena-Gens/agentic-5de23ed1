import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Poppins, Inter } from "next/font/google";

const headingFont = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"]
});

const bodyFont = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"]
});

export const metadata: Metadata = {
  title: "NimbusSense | Hyperlocal IoT Weather Intelligence",
  description:
    "Implementation blueprint for a 5 km hyperlocal IoT weather prediction network with end-to-end architecture, hardware, firmware, data, ML, and deployment plan."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${headingFont.className}`}>
      <body className={bodyFont.className}>
        {children}
      </body>
    </html>
  );
}
