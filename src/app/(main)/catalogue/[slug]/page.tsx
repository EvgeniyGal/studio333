import Image from 'next/image';
import { notFound } from 'next/navigation';
import { products } from '@/lib/data';
import { formatPrice } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { AddToCartButton } from '@/components/products/AddToCartButton';
import { CheckCircle } from 'lucide-react';

type ProductPageProps = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = products.find((p) => p.slug === params.slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-12 md:px-6 md:py-16">
      <div className="grid gap-12 md:grid-cols-2 lg:gap-16">
        <div className="overflow-hidden rounded-lg">
          <Image
            src={product.images[0].url}
            alt={product.images[0].alt}
            width={1200}
            height={900}
            className="aspect-[4/3] w-full object-cover"
            data-ai-hint="product image"
          />
        </div>
        
        <div className="flex flex-col justify-center space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <Badge variant="secondary">{product.category}</Badge>
              {product.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="capitalize">{tag}</Badge>
              ))}
            </div>
            <h1 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {product.name}
            </h1>
          </div>

          <p className="text-3xl font-bold text-primary">{formatPrice(product.price)}</p>
          
          <div className="text-muted-foreground prose">
            <p>{product.description}</p>
          </div>
          
          <div>
            {product.stock > 0 ? (
                <div className="flex items-center gap-2 text-sm text-green-600">
                    <CheckCircle className="h-4 w-4"/>
                    <span>In Stock ({product.stock} available)</span>
                </div>
            ) : (
                <p className="text-sm text-red-600">Out of Stock</p>
            )}
          </div>

          {product.stock > 0 && <AddToCartButton product={product} />}
        </div>
      </div>
    </div>
  );
}
