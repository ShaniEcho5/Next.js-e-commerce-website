import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { ProductCard } from "@/components/product-card";

export const dynamic = "force-dynamic";
export const metadata = { title: "Shop — Echo Ecom", description: "Browse every considered essential in the Echo Ecom collection." };

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const categories = await prisma.product.findMany({ select: { category: true }, distinct: ["category"], orderBy: { category: "asc" } });
  const active = category && categories.some(c => c.category === category) ? category : null;
  const products = await prisma.product.findMany({ where: active ? { category: active } : undefined, orderBy: { createdAt: "desc" } });

  return <main>
    <section className="page-head"><div className="container"><p className="eyebrow">ALL PRODUCTS</p><h1>{active ?? "Shop everything"}</h1><p className="muted">{products.length} {products.length === 1 ? "piece" : "pieces"} designed to earn their place in your everyday.</p></div></section>
    <section className="section container">
      <div className="filter-bar">
        <Link className={`filter-chip ${active ? "" : "is-active"}`} href="/shop">All</Link>
        {categories.map(c => <Link key={c.category} className={`filter-chip ${active === c.category ? "is-active" : ""}`} href={`/shop?category=${encodeURIComponent(c.category)}`}>{c.category}</Link>)}
      </div>
      {products.length === 0
        ? <p className="muted empty-state">No products in this category yet.</p>
        : <div className="product-grid">{products.map(product => <ProductCard key={product.id} product={product}/>)}</div>}
    </section>
  </main>;
}
