import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { CartProvider } from "@/context/CartContext";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Store",
  description: "Shop quality products across electronics, clothing, and home.",
};

export const viewport: Viewport = {
  themeColor: "#0B57A4",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="flex min-h-screen flex-col bg-page-background font-sans">
        <a
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-primary focus:shadow-lg"
          href="#main-content"
        >
          Skip to content
        </a>
        <CartProvider>
          <Suspense
            fallback={
              <div
                aria-hidden="true"
                className="h-[154px] bg-primary md:h-[90px]"
              />
            }
          >
            <Header />
          </Suspense>
          <main className="flex-1" id="main-content">
            {children}
          </main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
