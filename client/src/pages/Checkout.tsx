import { useState } from "react";
import Header from "@/components/Header";
import CheckoutForm from "@/components/CheckoutForm";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowLeft } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Checkout() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderNumber] = useState(() => `AT-${Date.now()}`);

  const handleCheckoutSubmit = async (formData: any) => {
    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    console.log('Processing order:', formData);
    setIsProcessing(false);
    setOrderComplete(true);
  };

  const handleBackToShopping = () => {
    console.log('Returning to home page');
    // In a real app, navigate back to home
  };

  if (orderComplete) {
    return (
      <div className="min-h-screen bg-background">
        <Header cartItemCount={0} />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-2xl mx-auto text-center">
            <Card>
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <CardTitle className="text-2xl text-green-600">Order Confirmed!</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Thank you for your purchase! Your Auto-Tite tool is being prepared for shipment.
                </p>
                
                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="font-medium">Order Number: <span data-testid="order-number">{orderNumber}</span></p>
                  <p className="text-sm text-muted-foreground mt-1">
                    You will receive a confirmation email shortly with tracking information.
                  </p>
                </div>

                <div className="space-y-2 text-sm">
                  <p>✓ Expected delivery: 3-5 business days</p>
                  <p>✓ 2-year warranty included</p>
                  <p>✓ 30-day money-back guarantee</p>
                </div>

                <Button
                  onClick={handleBackToShopping}
                  className="mt-6"
                  data-testid="button-continue-shopping"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Continue Shopping
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
        
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header cartItemCount={2} />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Checkout</h1>
          <p className="text-muted-foreground">Complete your Auto-Tite tool purchase</p>
        </div>

        <CheckoutForm
          orderTotal={429.84}
          onSubmit={handleCheckoutSubmit}
          isLoading={isProcessing}
        />
      </div>
      
      <Footer />
    </div>
  );
}