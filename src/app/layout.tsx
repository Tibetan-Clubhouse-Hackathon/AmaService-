import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Neighbour",
  description: "Community marketplace for Tibetan and Himalayan communities",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
