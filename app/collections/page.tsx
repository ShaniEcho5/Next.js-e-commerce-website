import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
export const metadata = { title: "Shop All Collections | Echo Ecom — Browse by Category", description: "Browse Echo Ecom collections organized by category. Find curated product selections across all departments and shop the styles that match your needs." };

export default async function CollectionsPage() {
  const products = await prisma.product.findMany({ orderBy: { createdAt: "desc" } });
  const collections = products.reduce((groups, product) => {
    const group = groups.find(g => g.category === product.category);
    if (group) { group.count += 1; return groups; }
    groups.push({ category: product.category, count: 1, image: product.image });
    return groups;
  }, [] as { category: string; count: number; image: string }[]);

  return <main>
    <section className="page-head"><div className="container"><p className="eyebrow">BROWSE BY COLLECTION</p><h1>Collections</h1><p className="muted">Grouped by the part of life they belong to.</p></div></section>
    <section className="section container">
      <div className="collection-cards">
        {collections.map(collection => <Link key={collection.category} className="collection-card" href={`/shop?category=${encodeURIComponent(collection.category)}`}>
          <img src={collection.image} alt={collection.category}/>
          <div className="collection-card-body">
            <div><strong>{collection.category}</strong><small>{collection.count} {collection.count === 1 ? "piece" : "pieces"}</small></div>
            <ArrowRight size={18}/>
          </div>
        </Link>)}
      </div>
    </section>
  </main>;
}
