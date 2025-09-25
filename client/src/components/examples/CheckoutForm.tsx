import CheckoutForm from '../CheckoutForm';
import { ThemeProvider } from '../ThemeProvider';

export default function CheckoutFormExample() {
  return (
    <ThemeProvider>
      <div className="p-4">
        <CheckoutForm 
          orderTotal={214.92}
          onSubmit={(data) => console.log('Form submitted:', data)}
          isLoading={false}
        />
      </div>
    </ThemeProvider>
  );
}