'use client';

import Link from 'next/link';
import { useCart } from '@/hooks/use-cart';
import { formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { CartItems } from '@/components/cart/CartItems';
import { ShoppingBag } from 'lucide-react';

export default function CartPage() {
  const { items, totalPrice, itemCount } = useCart();

  if (itemCount === 0) {
    return (
      <div className="container mx-auto flex flex-col items-center justify-center gap-6 px-4 py-16 text-center md:px-6 md:py-24">
        <ShoppingBag className="h-16 w-16 text-muted-foreground" />
        <h1 className="font-headline text-3xl font-bold">Your Cart is Empty</h1>
        <p className="max-w-md text-muted-foreground">
          Looks like you haven't added any beautiful bouquets yet. Explore our collection to find something special.
        </p>
        <Button asChild>
          <Link href="/catalogue">Start Shopping</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 md:px-6 md:py-16">
      <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground mb-8">
        Your Shopping Cart
      </h1>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
            <CartItems />
        </div>
        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span>Subtotal ({itemCount} items)</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-green-600">Free</span>
              </div>
              <div className="flex justify-between font-bold text-lg border-t pt-4">
                <span>Total</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button asChild className="w-full" size="lg">
                <Link href="/checkout">Proceed to Checkout</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
