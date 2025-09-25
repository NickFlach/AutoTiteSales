import HeroSection from '../HeroSection';
import { ThemeProvider } from '../ThemeProvider';

export default function HeroSectionExample() {
  return (
    <ThemeProvider>
      <HeroSection 
        onBuyNowClick={() => console.log('Buy Now clicked')}
        onLearnMoreClick={() => console.log('Learn More clicked')}
      />
    </ThemeProvider>
  );
}