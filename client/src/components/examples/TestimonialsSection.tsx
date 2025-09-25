import TestimonialsSection from '../TestimonialsSection';
import { ThemeProvider } from '../ThemeProvider';

export default function TestimonialsSectionExample() {
  return (
    <ThemeProvider>
      <TestimonialsSection onContactClick={() => console.log('Contact clicked')} />
    </ThemeProvider>
  );
}