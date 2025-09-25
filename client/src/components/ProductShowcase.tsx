import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight, Award, Shield, Zap } from "lucide-react";
import productImage from "@assets/generated_images/Auto-Tite_product_photography_a914e028.png";
import patentImage from "@assets/generated_images/Patent_certificate_badge_8afbe7d1.png";

interface ProductShowcaseProps {
  onAddToCart?: (quantity: number) => void;
}

export default function ProductShowcase({ onAddToCart }: ProductShowcaseProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  // Mock additional product images - todo: remove mock functionality
  const productImages = [
    productImage,
    productImage, // Todo: replace with different angles
    productImage, // Todo: replace with detail shots
  ];

  const features = [
    { icon: Award, title: "Patented Design", description: "Exclusive patented mechanism for superior performance" },
    { icon: Shield, title: "Professional Grade", description: "Built to withstand demanding industrial applications" },
    { icon: Zap, title: "Precision Engineering", description: "Micro-adjustment capabilities for exact specifications" },
  ];

  const handlePrevImage = () => {
    setSelectedImageIndex((prev) => (prev === 0 ? productImages.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setSelectedImageIndex((prev) => (prev === productImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            {/* Main Product Image */}
            <Card className="overflow-hidden">
              <CardContent className="p-0 relative">
                <img
                  src={productImages[selectedImageIndex]}
                  alt="Auto-Tite Tool"
                  className="w-full h-96 object-cover"
                />
                
                {/* Image Navigation */}
                {productImages.length > 1 && (
                  <>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur"
                      onClick={handlePrevImage}
                      data-testid="button-prev-image"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur"
                      onClick={handleNextImage}
                      data-testid="button-next-image"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </Button>
                  </>
                )}
              </CardContent>
            </Card>

            {/* Thumbnail Images */}
            <div className="flex gap-2 overflow-x-auto">
              {productImages.map((image, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className={`flex-shrink-0 p-1 h-20 w-20 ${
                    selectedImageIndex === index ? 'ring-2 ring-primary' : ''
                  }`}
                  onClick={() => setSelectedImageIndex(index)}
                  data-testid={`thumbnail-${index}`}
                >
                  <img src={image} alt={`View ${index + 1}`} className="w-full h-full object-cover rounded" />
                </Button>
              ))}
            </div>

            {/* Patent Certificate */}
            <Card className="bg-gradient-to-r from-primary/10 to-accent/10">
              <CardContent className="p-4 flex items-center gap-4">
                <img src={patentImage} alt="Patent Certificate" className="w-16 h-12 object-cover rounded" />
                <div>
                  <Badge className="mb-2" data-testid="badge-certified">Certified Patent</Badge>
                  <p className="text-sm text-muted-foreground">
                    Officially registered patented technology with verified authenticity
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">Auto-Tite Professional Tool</h2>
              <p className="text-muted-foreground text-lg">
                Precision-engineered patented tool designed for professional applications requiring 
                exact specifications and reliable performance.
              </p>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-foreground" data-testid="price-current">$199</span>
              <span className="text-lg text-muted-foreground line-through">$249</span>
              <Badge className="bg-safety-orange text-white" data-testid="badge-discount">20% OFF</Badge>
            </div>

            {/* Features */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Key Features</h3>
              {features.map((feature, index) => (
                <div key={index} className="flex gap-3">
                  <feature.icon className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-medium">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Quantity & Add to Cart */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <label htmlFor="quantity" className="font-medium">Quantity:</label>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    data-testid="button-decrease-quantity"
                  >
                    -
                  </Button>
                  <input
                    id="quantity"
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-16 text-center border rounded px-2 py-1"
                    data-testid="input-quantity"
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(quantity + 1)}
                    data-testid="button-increase-quantity"
                  >
                    +
                  </Button>
                </div>
              </div>

              <Button
                size="lg"
                className="w-full bg-safety-orange hover:bg-safety-orange/90 text-white border-0"
                onClick={() => {
                  console.log(`Adding ${quantity} items to cart`);
                  onAddToCart?.(quantity);
                }}
                data-testid="button-add-to-cart"
              >
                Add to Cart - ${199 * quantity}
              </Button>
            </div>

            {/* Trust Signals */}
            <div className="border-t pt-4 space-y-2 text-sm text-muted-foreground">
              <p>✓ 2-Year Warranty</p>
              <p>✓ Free Shipping on Orders Over $150</p>
              <p>✓ 30-Day Money-Back Guarantee</p>
              <p>✓ Professional Support Available</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}