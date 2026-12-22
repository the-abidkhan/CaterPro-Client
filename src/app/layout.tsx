
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CaterPro | Premium Catering Services",
  description:
    "Make every occasion unforgettable with CaterPro's premium catering services.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
