import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ProductShowcase from "@/components/ProductShowcase";
import SpecificationsSection from "@/components/SpecificationsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import Footer from "@/components/Footer";
import ShoppingCart, { CartItem } from "@/components/ShoppingCart";
import { Button } from "@/components/ui/button";
import productImage from "@assets/generated_images/Auto-Tite_product_photography_a914e028.png";

interface Product {
  id: string;
  sku: string;
  name: string;
  description: string;
  price: string;
  stockQuantity: number;
  reservedQuantity: number;
  status: string;
}

export default function Home() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Fetch product data
  const { data: products } = useQuery({
    queryKey: ['/api/products'],
    queryFn: async () => {
      const response = await apiRequest('GET', '/api/products');
      return await response.json() as Product[];
    },
  });

  const product = products?.[0]; // Get the Auto-Tite product

  const addToCart = (quantity: number) => {
    if (!product) {
      console.error('Product not available');
      return;
    }

    const existingItem = cartItems.find(item => item.id === product.id);
    
    if (existingItem) {
      setCartItems(items =>
        items.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      );
    } else {
      const newItem: CartItem = {
        id: product.id,
        name: product.name,
        price: parseFloat(product.price),
        quantity: quantity,
        image: productImage
      };
      setCartItems(items => [...items, newItem]);
    }
    
    // Show cart after adding item
    setIsCartOpen(true);
    console.log(`Added ${quantity} ${product.name} to cart`);
  };

  const updateCartQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeCartItem(id);
    } else {
      setCartItems(items =>
        items.map(item =>
          item.id === id ? { ...item, quantity } : item
        )
      );
    }
  };

  const removeCartItem = (id: string) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const handleCheckout = () => {
    console.log('Proceeding to checkout with items:', cartItems);
    // In a real app, navigate to checkout page
    setIsCartOpen(false);
  };

  const handleBuyNow = () => {
    addToCart(1);
  };

  const scrollToProduct = () => {
    const productSection = document.getElementById('product-showcase');
    productSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header
        cartItemCount={cartItemCount}
        onCartClick={() => setIsCartOpen(true)}
      />

      {/* Hero Section */}
      <HeroSection
        onBuyNowClick={handleBuyNow}
        onLearnMoreClick={scrollToProduct}
      />

      {/* Product Showcase */}
      <div id="product-showcase">
        <ProductShowcase onAddToCart={addToCart} />
      </div>

      {/* Specifications */}
      <div id="specifications">
        <SpecificationsSection />
      </div>

      {/* Testimonials */}
      <div id="testimonials">
        <TestimonialsSection />
      </div>

      {/* Footer */}
      <Footer onContactSubmit={(email) => console.log('Newsletter signup:', email)} />

      {/* Shopping Cart */}
      <ShoppingCart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={updateCartQuantity}
        onRemoveItem={removeCartItem}
        onCheckout={handleCheckout}
        trigger={
          <Button
            variant="outline"
            className="fixed bottom-4 right-4 z-50 shadow-lg"
            data-testid="floating-cart-button"
          >
            Cart ({cartItemCount})
          </Button>
        }
      />
    </div>
  );
}