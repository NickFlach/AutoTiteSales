import ShoppingCart, { CartItem } from '../ShoppingCart';
import { ThemeProvider } from '../ThemeProvider';
import productImage from "@assets/generated_images/Auto-Tite_product_photography_a914e028.png";

export default function ShoppingCartExample() {
  // Todo: remove mock functionality
  const mockItems: CartItem[] = [
    {
      id: '1',
      name: 'Auto-Tite Professional Tool',
      price: 199,
      quantity: 2,
      image: productImage
    }
  ];

  return (
    <ThemeProvider>
      <div className="p-4">
        <ShoppingCart
          items={mockItems}
          onUpdateQuantity={(id, quantity) => console.log(`Update ${id} to ${quantity}`)}
          onRemoveItem={(id) => console.log(`Remove ${id}`)}
          onCheckout={() => console.log('Checkout clicked')}
        />
      </div>
    </ThemeProvider>
  );
}