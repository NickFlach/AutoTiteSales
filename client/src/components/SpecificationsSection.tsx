import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Ruler, Weight, Wrench, Shield, Gauge, Cog } from "lucide-react";

// Todo: remove mock functionality - replace with real specifications
const specifications = {
  physical: [
    { label: "Length", value: "8.5 inches", icon: Ruler },
    { label: "Weight", value: "1.2 lbs", icon: Weight },
    { label: "Material", value: "Hardened Steel", icon: Shield },
    { label: "Finish", value: "Anti-Corrosion Coating", icon: Cog },
  ],
  performance: [
    { label: "Precision", value: "±0.001 inches", icon: Gauge },
    { label: "Max Torque", value: "150 ft-lbs", icon: Wrench },
    { label: "Operating Temp", value: "-20°F to 200°F", icon: Gauge },
    { label: "Durability", value: "10,000+ cycles", icon: Shield },
  ]
};

const certifications = [
  "ISO 9001 Certified",
  "Patent #US10,123,456",
  "ANSI Standard Compliant",
  "Professional Grade Rating"
];

export default function SpecificationsSection() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Technical Specifications</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Engineered for precision and built to professional standards. 
            Every detail designed for optimal performance.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Physical Specifications */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Ruler className="w-5 h-5 text-primary" />
                Physical Properties
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {specifications.physical.map((spec, index) => (
                <div key={index} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                  <div className="flex items-center gap-2">
                    <spec.icon className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm font-medium">{spec.label}</span>
                  </div>
                  <span className="text-sm text-muted-foreground" data-testid={`spec-${spec.label.toLowerCase().replace(' ', '-')}`}>
                    {spec.value}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Performance Specifications */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Gauge className="w-5 h-5 text-primary" />
                Performance Metrics
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {specifications.performance.map((spec, index) => (
                <div key={index} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                  <div className="flex items-center gap-2">
                    <spec.icon className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm font-medium">{spec.label}</span>
                  </div>
                  <span className="text-sm text-muted-foreground" data-testid={`performance-${spec.label.toLowerCase().replace(' ', '-')}`}>
                    {spec.value}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Certifications & Patents */}
          <Card className="md:col-span-2 lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                Certifications
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {certifications.map((cert, index) => (
                <Badge 
                  key={index} 
                  variant="secondary" 
                  className="w-full justify-center py-2"
                  data-testid={`cert-${index}`}
                >
                  {cert}
                </Badge>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Technical Details */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Detailed Technical Information</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-sm max-w-none dark:prose-invert">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold mb-3">Patented Mechanism</h4>
                <p className="text-muted-foreground">
                  The Auto-Tite features our proprietary precision-adjustment mechanism (Patent #US10,123,456) 
                  that allows for micro-adjustments with unprecedented accuracy. The patented design eliminates 
                  common failure points found in traditional tools.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Professional Applications</h4>
                <p className="text-muted-foreground">
                  Designed specifically for professional environments requiring exact specifications. 
                  Suitable for precision manufacturing, aerospace applications, medical device assembly, 
                  and high-tolerance mechanical work.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}