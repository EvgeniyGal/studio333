import Link from 'next/link';
import { User, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/Logo';
import { CartIcon } from '@/components/cart/CartIcon';

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Logo />
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          <Link
            href="/"
            className="text-foreground/80 transition-colors hover:text-foreground"
          >
            Home
          </Link>
          <Link
            href="/catalogue"
            className="text-foreground/80 transition-colors hover:text-foreground"
          >
            Catalogue
          </Link>
          <Link
            href="/admin"
            className="text-foreground/80 transition-colors hover:text-foreground"
          >
            Admin
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon">
            <Search className="size-5" />
            <span className="sr-only">Search</span>
          </Button>
           <Button variant="ghost" size="icon" asChild>
            <Link href="/login">
              <User className="size-5" />
              <span className="sr-only">Account</span>
            </Link>
          </Button>
          <CartIcon />
        </div>
      </div>
    </header>
  );
}
