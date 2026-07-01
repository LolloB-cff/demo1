import { ProductCard } from "@/components/ProductCard";

export default function Home() {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center p-10 dark">
      <ProductCard
        name="Sneakers Urban Pro"
        price={89.99}
        originalPrice={129.99}
        badge="Novità"
        imageUrl="/866-200x300.jpg"
        imageAlt="Sneakers Urban Pro"
      />
    </main>
  );
}