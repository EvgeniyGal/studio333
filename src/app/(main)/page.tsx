import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { products } from '@/lib/data';
import { ProductCard } from '@/components/products/ProductCard';
import { Truck, Flower, ShieldCheck } from 'lucide-react';

export default function HomePage() {
  const featuredProducts = products.slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] w-full overflow-hidden bg-secondary/30">
        <Image
          src="https://picsum.photos/seed/hero-bg/1800/1200"
          alt="Elegant flower arrangement background"
          fill
          className="object-cover object-center opacity-40"
          data-ai-hint="background flowers"
          priority
        />
        <div className="container relative mx-auto flex h-full flex-col items-center justify-center px-4 text-center md:px-6">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Artfully Crafted Bouquets
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-foreground/80 md:text-xl">
            Experience the art of floristry with our exquisite, hand-crafted arrangements for every occasion.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link href="/catalogue">Shop All Flowers</Link>
          </Button>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-12 text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Our Featured Bouquets
            </h2>
            <p className="mt-4 max-w-xl mx-auto text-lg text-muted-foreground">
              Handpicked by our florists, these stunning arrangements are our current favorites.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-secondary/30 py-16 sm:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-12 text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Why Bloom Boutique?
            </h2>
            <p className="mt-4 max-w-xl mx-auto text-lg text-muted-foreground">
              We are passionate about providing the best floral experiences.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-12 text-center md:grid-cols-3">
            <div className="flex flex-col items-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Flower className="h-8 w-8" />
              </div>
              <h3 className="font-headline text-xl font-semibold">Freshest Blooms</h3>
              <p className="mt-2 text-muted-foreground">
                We source our flowers daily from the best growers to ensure unparalleled freshness and longevity.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Truck className="h-8 w-8" />
              </div>
              <h3 className="font-headline text-xl font-semibold">Reliable Delivery</h3>
              <p className="mt-2 text-muted-foreground">
                Our arrangements are carefully packaged and delivered on time, every time, for your special moments.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                <ShieldCheck className="h-8 w-8" />
              </div>
              <h3 className="font-headline text-xl font-semibold">Satisfaction Guaranteed</h3>
              <p className="mt-2 text-muted-foreground">
                We stand behind the quality of our work. If you're not happy, we'll make it right.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
