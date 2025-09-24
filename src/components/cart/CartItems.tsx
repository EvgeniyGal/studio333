'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/hooks/use-cart';
import { formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { X, Minus, Plus } from 'lucide-react';

export function CartItems() {
  const { items, updateItemQuantity, removeItem } = useCart();

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div key={item.id} className="flex items-start gap-4 rounded-lg border p-4">
          <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-md">
            <Image
              src={item.image.url}
              alt={item.image.alt}
              fill
              className="object-cover"
            />
          </div>
          <div className="flex-1">
            <Link href={`/catalogue/${item.id}`} className="font-semibold hover:text-primary">{item.name}</Link>
            <p className="text-muted-foreground">{formatPrice(item.price)}</p>
            <div className="mt-2 flex items-center">
                <div className="flex items-center rounded-md border h-9">
                    <Button variant="ghost" size="icon" onClick={() => updateItemQuantity(item.id, item.quantity - 1)} className="rounded-r-none border-r h-full w-9">
                    <Minus className="h-4 w-4" />
                    </Button>
                    <Input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => updateItemQuantity(item.id, parseInt(e.target.value, 10) || 1)}
                        className="w-12 border-none text-center focus-visible:ring-0 h-full"
                    />
                    <Button variant="ghost" size="icon" onClick={() => updateItemQuantity(item.id, item.quantity + 1)} className="rounded-l-none border-l h-full w-9">
                    <Plus className="h-4 w-4" />
                    </Button>
                </div>
            </div>
          </div>
          <div className="text-right">
            <p className="font-semibold">{formatPrice(item.price * item.quantity)}</p>
            <Button
              variant="ghost"
              size="icon"
              className="mt-2 text-muted-foreground hover:text-destructive"
              onClick={() => removeItem(item.id)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
