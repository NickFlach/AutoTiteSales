import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Shield, Award, Zap } from "lucide-react";
import heroImage from "@assets/generated_images/Professional_Auto-Tite_tool_in_use_306f881f.png";

interface HeroSectionProps {
  onBuyNowClick?: () => void;
  onLearnMoreClick?: () => void;
}

export default function HeroSection({ onBuyNowClick, onLearnMoreClick }: HeroSectionProps) {
  return (
    <section className="relative min-h-[600px] flex items-center overflow-hidden">
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Professional using Auto-Tite tool in workshop"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          {/* Patent Badge */}
          <Badge className="mb-6 bg-safety-orange text-white border-0" data-testid="badge-patent">
            <Award className="w-4 h-4 mr-2" />
            Patented Technology
          </Badge>

          {/* Headline */}
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Precision Engineering
            <span className="block text-safety-orange">Auto-Tite Tool</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl text-gray-200 mb-8 leading-relaxed">
            Revolutionary patented mechanism delivers unmatched precision and reliability. 
            Trusted by professionals worldwide for critical applications.
          </p>

          {/* Features List */}
          <div className="flex flex-wrap gap-4 mb-8">
            <div className="flex items-center text-white">
              <Shield className="w-5 h-5 mr-2 text-safety-orange" />
              <span>Patented Design</span>
            </div>
            <div className="flex items-center text-white">
              <Zap className="w-5 h-5 mr-2 text-safety-orange" />
              <span>Superior Precision</span>
            </div>
            <div className="flex items-center text-white">
              <Award className="w-5 h-5 mr-2 text-safety-orange" />
              <span>Professional Grade</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              className="bg-safety-orange hover:bg-safety-orange/90 text-white border-0"
              onClick={() => {
                console.log('Buy Now clicked');
                onBuyNowClick?.();
              }}
              data-testid="button-buy-now"
            >
              Buy Now - $199
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/10 backdrop-blur border-white/20 text-white hover:bg-white/20"
              onClick={() => {
                console.log('Learn More clicked');
                onLearnMoreClick?.();
              }}
              data-testid="button-learn-more"
            >
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}