import type { Metadata } from "next";
import { Tiny5, Pixelify_Sans } from "next/font/google";
import "./globals.css";

const tiny5 = Tiny5({
  variable: "--font-tiny5",
  subsets: ["latin"],
  weight: "400",
});

const pixelify = Pixelify_Sans({
  variable: "--font-pixelify",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hatim · Portfolio",
  description: "Mi portfolio, en forma de escritorio retro",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${tiny5.variable} ${pixelify.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">{children}</body>
      
    </html>
  );
}
