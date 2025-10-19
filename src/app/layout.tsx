import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "SaaS Landing Template | Modern Next.js Template",
  description: "Professional SaaS landing page template built with Next.js, Tailwind CSS, and Framer Motion. Perfect for your next project.",
  keywords: "SaaS, landing page, Next.js, Tailwind CSS, TypeScript, template",
  authors: [{ name: "SaaS Template" }],
  openGraph: {
    title: "SaaS Landing Template",
    description: "Professional SaaS landing page template built with Next.js",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
