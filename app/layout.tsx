import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Achref Segni | Embedded Systems & IoT Engineer",
  description:
    "Portfolio of Achref Segni, an embedded systems and IoT engineer specializing in STM32 firmware, connected systems, and TinyML.",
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