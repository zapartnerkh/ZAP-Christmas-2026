import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ZAP Christmas Celebration 2026 | One Team. One Dream. One ZAP.",
  description:
    "Celebrating Merry Christmas 2026 and Happy New Year 2027 together as One ZAP Family — ZAP ZEAL ASPIRATION PARTNER ASIA CO., LTD."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
