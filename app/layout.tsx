import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dr. Afraz — Private Physician Auckland, New Zealand",
  description:
    "Concierge private medicine by Dr. Afraz. Specialist in longevity, IV therapy, medicinal cannabis, men's health, and hormone optimisation. Auckland, New Zealand.",
  keywords: [
    "private doctor Auckland",
    "concierge medicine NZ",
    "IV therapy Auckland",
    "medicinal cannabis NZ",
    "men's health Auckland",
    "longevity medicine New Zealand",
    "testosterone replacement NZ",
    "private physician Auckland",
    "hormone optimisation NZ",
    "concierge GP Auckland",
  ],
  openGraph: {
    title: "Dr. Afraz — Private Physician Auckland, New Zealand",
    description:
      "Concierge private medicine by Dr. Afraz. Specialist in longevity, IV therapy, medicinal cannabis, men's health, and hormone optimisation.",
    locale: "en_NZ",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-NZ">
      <body className={`${cormorant.variable} ${dmSans.variable} antialiased`}>
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
