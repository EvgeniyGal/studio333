'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/use-cart';
import type { Product } from '@/lib/types';
import { Input } from '../ui/input';
import { Minus, Plus } from 'lucide-react';

type AddToCartButtonProps = {
  product: Product;
};

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();

  const handleAddToCart = () => {
    if (quantity > 0) {
      addItem(product, quantity);
    }
  };

  const increment = () => setQuantity((q) => q + 1);
  const decrement = () => setQuantity((q) => Math.max(1, q - 1));

  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center rounded-md border">
        <Button variant="ghost" size="icon" onClick={decrement} className="rounded-r-none border-r">
          <Minus className="h-4 w-4" />
        </Button>
        <Input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(parseInt(e.target.value, 10) || 1)}
          className="w-16 border-none text-center focus-visible:ring-0"
        />
        <Button variant="ghost" size="icon" onClick={increment} className="rounded-l-none border-l">
          <Plus className="h-4 w-4" />
        </Button>
      </div>
      <Button onClick={handleAddToCart} size="lg" className="flex-1">
        Add to Cart
      </Button>
    </div>
  );
}
