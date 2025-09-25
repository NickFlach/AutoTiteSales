import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Star, Quote } from "lucide-react";

// Todo: remove mock functionality - replace with real testimonials
const testimonials = [
  {
    id: 1,
    name: "Dr. Sarah Mitchell",
    title: "Senior Manufacturing Engineer",
    company: "Precision Aerospace Corp",
    rating: 5,
    content: "The Auto-Tite has revolutionized our precision assembly process. The patented mechanism delivers exactly the tolerances we need for aerospace components. Absolutely essential for our quality standards.",
    avatar: "SM"
  },
  {
    id: 2,
    name: "Marcus Rodriguez",
    title: "Master Technician",
    company: "Advanced Medical Devices",
    rating: 5,
    content: "After 20 years in medical device manufacturing, I can say the Auto-Tite is the most precise tool I've ever used. The patent-protected design makes all the difference in critical applications.",
    avatar: "MR"
  },
  {
    id: 3,
    name: "Jennifer Chen",
    title: "Quality Control Manager",
    company: "TechPrecision Industries",
    rating: 5,
    content: "We've tested dozens of tools, but nothing comes close to the Auto-Tite's consistency. The patented technology ensures every measurement is exact. Our quality metrics have improved dramatically.",
    avatar: "JC"
  }
];

const stats = [
  { value: "99.8%", label: "Precision Accuracy" },
  { value: "500+", label: "Professional Users" },
  { value: "2-Year", label: "Warranty" },
  { value: "24/7", label: "Support" }
];

interface TestimonialsSectionProps {
  onContactClick?: () => void;
}

export default function TestimonialsSection({ onContactClick }: TestimonialsSectionProps) {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Trusted by Professionals</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            See why industry leaders choose Auto-Tite for their most critical applications
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center">
              <CardContent className="pt-6">
                <div className="text-2xl md:text-3xl font-bold text-primary mb-1" data-testid={`stat-${index}`}>
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="relative hover-elevate">
              <CardContent className="pt-6">
                <Quote className="w-8 h-8 text-primary/20 absolute top-4 right-4" />
                
                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {renderStars(testimonial.rating)}
                </div>

                {/* Content */}
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src="" alt={testimonial.name} />
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {testimonial.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-foreground" data-testid={`testimonial-name-${testimonial.id}`}>
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.title}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.company}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-0">
          <CardContent className="text-center py-12">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Join Hundreds of Satisfied Professionals
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Experience the precision and reliability that industry leaders trust. 
              Get your Auto-Tite tool today with our 30-day money-back guarantee.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Badge className="bg-safety-orange text-white border-0 px-6 py-2 text-base">
                30-Day Money-Back Guarantee
              </Badge>
              <Badge variant="secondary" className="px-6 py-2 text-base">
                Professional Support Included
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}