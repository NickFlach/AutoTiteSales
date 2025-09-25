import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Menu, X, Shield } from "lucide-react";
import { Link } from "wouter";
import ThemeToggle from "./ThemeToggle";

interface HeaderProps {
  cartItemCount?: number;
  onCartClick?: () => void;
}

export default function Header({ cartItemCount = 0, onCartClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <Shield className="h-8 w-8 text-primary" />
              <div className="flex flex-col">
                <span className="text-xl font-bold text-foreground">Auto-Tite</span>
                <span className="text-xs text-muted-foreground">Patented Technology</span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <a href="#product" className="text-foreground hover:text-primary transition-colors">
              <Button variant="ghost" data-testid="link-product">Product</Button>
            </a>
            <a href="#specifications" className="text-foreground hover:text-primary transition-colors">
              <Button variant="ghost" data-testid="link-specifications">Specifications</Button>
            </a>
            <a href="#testimonials" className="text-foreground hover:text-primary transition-colors">
              <Button variant="ghost" data-testid="link-testimonials">Reviews</Button>
            </a>
            <Link href="/contact">
              <Button variant="ghost" data-testid="link-contact">Contact</Button>
            </Link>
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            <ThemeToggle />
            
            {/* Cart Button */}
            <Button
              variant="outline"
              size="icon"
              className="relative"
              onClick={() => {
                console.log('Cart clicked');
                onCartClick?.();
              }}
              data-testid="button-cart"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartItemCount > 0 && (
                <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs">
                  {cartItemCount}
                </Badge>
              )}
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t bg-background py-4">
            <nav className="flex flex-col gap-2">
              <a href="#product" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="ghost" className="justify-start w-full" data-testid="mobile-link-product">Product</Button>
              </a>
              <a href="#specifications" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="ghost" className="justify-start w-full" data-testid="mobile-link-specifications">Specifications</Button>
              </a>
              <a href="#testimonials" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="ghost" className="justify-start w-full" data-testid="mobile-link-testimonials">Reviews</Button>
              </a>
              <Link href="/contact">
                <Button variant="ghost" className="justify-start w-full" data-testid="mobile-link-contact" onClick={() => setMobileMenuOpen(false)}>Contact</Button>
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}