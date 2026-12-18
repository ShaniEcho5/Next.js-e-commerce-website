import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { CartProvider } from "@/components/cart-provider";
import { Header } from "@/components/header";

export const metadata: Metadata = {
  title: "Echo Ecom — Objects for everyday living",
  description: "Discover thoughtful essentials for your everyday life."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Header />
          {children}
          <footer className="footer"><div className="container footer-inner"><strong>Echo Ecom</strong><nav className="footer-nav"><Link href="/shop">Shop</Link><Link href="/collections">Collections</Link><Link href="/our-story">Our story</Link><Link href="/contact">Contact</Link></nav><span>© 2026 Echo Ecom</span></div></footer>
        </CartProvider>
      </body>
    </html>
  );
}
