import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Course Selection | Premium Learning Experience",
  description: "Explore our cutting-edge courses in AI, Cloud Computing, Cyber Security, MERN Stack, and Web3 technologies.",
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
