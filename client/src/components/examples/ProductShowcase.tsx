import ProductShowcase from '../ProductShowcase';
import { ThemeProvider } from '../ThemeProvider';

export default function ProductShowcaseExample() {
  return (
    <ThemeProvider>
      <ProductShowcase onAddToCart={(quantity) => console.log(`Added ${quantity} items to cart`)} />
    </ThemeProvider>
  );
}