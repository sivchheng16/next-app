import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Portfolio website built with Next.js. talking about my projects and skills. That i had learn from koompi community.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const font = "font-family: Arial, Helvetica, sans-serif;";
  return (
    <html lang="en">
      <body className={font}>{children}</body>
    </html>
  );
}
