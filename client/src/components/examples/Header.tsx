import Header from '../Header';
import { ThemeProvider } from '../ThemeProvider';

export default function HeaderExample() {
  return (
    <ThemeProvider>
      <Header cartItemCount={2} onCartClick={() => console.log('Cart clicked')} />
    </ThemeProvider>
  );
}