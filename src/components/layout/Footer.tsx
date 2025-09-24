import { Logo } from '@/components/Logo';

export function Footer() {
  return (
    <footer className="bg-secondary/40">
      <div className="container mx-auto px-4 py-8 md:px-6">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <Logo />
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Bloom Boutique. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {/* Add social media links here if needed */}
          </div>
        </div>
      </div>
    </footer>
  );
}
