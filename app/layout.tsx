import type { Metadata } from "next";
import "@fontsource/big-shoulders-display/700";
import "@fontsource/big-shoulders-display/900";
import "@fontsource-variable/instrument-sans";
import "./globals.css";
import "./upgrade.css";
import { CartProvider } from "@/components/CartProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";

export const metadata: Metadata = {
  title: { default: "HOWL — Headphones, earbuds and speakers made loud", template: "%s | HOWL" },
  description: "Haptic-bass headphones, noise-cancelling earbuds, gaming headsets and speakers. A concept store designed and built as a portfolio project.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
