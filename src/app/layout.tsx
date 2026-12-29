import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
// defines the common application structure
export const metadata: Metadata = {
  title: "MyGymFlow",
  description: "A private fitness journal.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body>{children}</body>
    </html>
  );
}
