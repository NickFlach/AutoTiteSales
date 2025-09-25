import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Shield, Mail, Phone, MapPin, Award } from "lucide-react";

interface FooterProps {
  onContactSubmit?: (email: string) => void;
}

export default function Footer({ onContactSubmit }: FooterProps) {
  const handleEmailSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;
    console.log('Newsletter signup:', email);
    onContactSubmit?.(email);
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted/30 border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Shield className="h-8 w-8 text-primary" />
              <div>
                <div className="text-xl font-bold">Auto-Tite</div>
                <div className="text-sm text-muted-foreground">Patented Technology</div>
              </div>
            </div>
            <p className="text-muted-foreground">
              Revolutionary precision tools with patented technology, trusted by professionals worldwide 
              for critical applications requiring exact specifications.
            </p>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-primary" />
              <span className="text-sm">Patent #US10,123,456</span>
            </div>
          </div>

          {/* Product Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Product</h3>
            <nav className="flex flex-col space-y-2">
              <Button variant="ghost" className="justify-start p-0 h-auto" data-testid="footer-link-specifications">
                Specifications
              </Button>
              <Button variant="ghost" className="justify-start p-0 h-auto" data-testid="footer-link-features">
                Features & Benefits
              </Button>
              <Button variant="ghost" className="justify-start p-0 h-auto" data-testid="footer-link-applications">
                Applications
              </Button>
              <Button variant="ghost" className="justify-start p-0 h-auto" data-testid="footer-link-warranty">
                Warranty Information
              </Button>
            </nav>
          </div>

          {/* Support Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Support</h3>
            <nav className="flex flex-col space-y-2">
              <Button variant="ghost" className="justify-start p-0 h-auto" data-testid="footer-link-contact">
                Contact Us
              </Button>
              <Button variant="ghost" className="justify-start p-0 h-auto" data-testid="footer-link-shipping">
                Shipping & Returns
              </Button>
              <Button variant="ghost" className="justify-start p-0 h-auto" data-testid="footer-link-faq">
                FAQ
              </Button>
              <Button variant="ghost" className="justify-start p-0 h-auto" data-testid="footer-link-technical">
                Technical Support
              </Button>
            </nav>
          </div>

          {/* Contact & Newsletter */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Get in Touch</h3>
            
            {/* Contact Info */}
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>1-800-AUTO-TITE</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>support@auto-tite.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Professional Tools HQ</span>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="space-y-2">
              <h4 className="font-medium">Newsletter</h4>
              <form onSubmit={handleEmailSubmit} className="flex gap-2">
                <Input
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  required
                  className="flex-1"
                  data-testid="input-newsletter-email"
                />
                <Button type="submit" size="sm" data-testid="button-newsletter-submit">
                  Subscribe
                </Button>
              </form>
              <p className="text-xs text-muted-foreground">
                Get updates on new products and professional tips
              </p>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-muted-foreground">
            © {currentYear} Auto-Tite. All rights reserved. Patent #US10,123,456
          </div>
          
          <div className="flex gap-6 text-sm">
            <Button variant="ghost" className="p-0 h-auto" data-testid="footer-link-privacy">
              Privacy Policy
            </Button>
            <Button variant="ghost" className="p-0 h-auto" data-testid="footer-link-terms">
              Terms of Service
            </Button>
            <Button variant="ghost" className="p-0 h-auto" data-testid="footer-link-patent">
              Patent Information
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}