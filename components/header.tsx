"use client";
import Link from "next/link";
import { Search, ShoppingBag, Menu, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "./cart-provider";

const links = [
  { href: "/shop", label: "Shop" },
  { href: "/collections", label: "Collections" },
  { href: "/our-story", label: "Our story" },
  { href: "/contact", label: "Contact" }
];

export function Header() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  return <header className="header"><div className="container nav">
    <Link className="brand" href="/" onClick={() => setOpen(false)}>Echo Ecom<span>.</span></Link>
    <nav className="desktop-nav">{links.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}</nav>
    <div className="nav-actions"><Link aria-label="Search products" href="/shop"><Search size={19}/></Link><Link className="bag-link" href="/cart"><ShoppingBag size={19}/><span>{count}</span></Link><button className="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={21}/> : <Menu size={21}/>}</button></div>
    {open && <nav className="mobile-nav">{links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}</nav>}
  </div></header>;
}
