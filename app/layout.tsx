import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const sharpSerif = localFont({
  src: "./fonts/SharpSerifTextPE-Bold.otf",
  variable: "--font-sharp-serif",
  weight: "700",
  style: "normal",
  display: "swap",
});

export const metadata: Metadata = {
  title: "danalves.com",
  description: "dan-alves.com is now danalves.com",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={sharpSerif.variable}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
