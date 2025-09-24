import Link from 'next/link';
import { Leaf } from 'lucide-react';
import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn(
        'group flex items-center gap-2 text-lg font-medium text-foreground/80 transition-colors hover:text-foreground',
        className
      )}
    >
      <div className="rounded-md bg-primary/10 p-1.5 ring-1 ring-inset ring-primary/20 transition-all group-hover:bg-primary/20 group-hover:ring-primary/30">
        <Leaf className="size-4 text-primary transition-transform group-hover:scale-110" />
      </div>
      <span className="font-headline tracking-wider">Bloom Boutique</span>
    </Link>
  );
}
