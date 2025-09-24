import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/types';
import { formatPrice } from '@/lib/utils';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="flex h-full transform flex-col overflow-hidden rounded-lg shadow-sm transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="p-0">
        <Link href={`/catalogue/${product.slug}`} className="block overflow-hidden">
          <Image
            src={product.images[0].url}
            alt={product.images[0].alt}
            width={800}
            height={600}
            className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
            data-ai-hint="product image"
          />
        </Link>
      </CardHeader>
      <CardContent className="flex-1 p-4">
        <h3 className="font-headline text-lg font-medium text-foreground">
          <Link href={`/catalogue/${product.slug}`} className="hover:text-primary transition-colors">
            {product.name}
          </Link>
        </h3>
      </CardContent>
      <CardFooter className="flex items-center justify-between p-4 pt-0">
        <p className="text-xl font-semibold text-primary">{formatPrice(product.price)}</p>
        <Button asChild size="sm">
          <Link href={`/catalogue/${product.slug}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
