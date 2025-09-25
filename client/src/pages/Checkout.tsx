import { useState, useEffect } from "react";
import Header from "@/components/Header";
import CheckoutForm from "@/components/CheckoutForm";
import StripeCheckout from "@/pages/StripeCheckout";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowLeft } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useLocation, useSearch } from "wouter";

export default function Checkout() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderData, setOrderData] = useState<any>(null);
  const [showStripeCheckout, setShowStripeCheckout] = useState(false);
  const [, setLocation] = useLocation();
  const searchParams = new URLSearchParams(useSearch());
  const { toast } = useToast();

  // Check for payment success from URL params (3DS redirect)
  useEffect(() => {
    const orderId = searchParams.get('order_id');
    const paymentSuccess = searchParams.get('payment_success');
    
    if (orderId && paymentSuccess === 'true') {
      // Fetch order and show success
      fetchOrderAndShowSuccess(orderId);
    }
  }, [searchParams]);

  const fetchOrderAndShowSuccess = async (orderId: string) => {
    try {
      const response = await apiRequest("GET", `/api/orders/${orderId}`);
      const order = await response.json();
      setOrderData(order);
      setOrderComplete(true);
    } catch (error) {
      console.error('Error fetching order:', error);
      toast({
        title: "Order Not Found",
        description: "Unable to find your order. Please contact support.",
        variant: "destructive",
      });
    }
  };

  const handleCheckoutSubmit = async (formData: any) => {
    setIsProcessing(true);
    
    try {
      // Create order in database
      const orderPayload = {
        customerEmail: formData.email,
        customerName: `${formData.firstName} ${formData.lastName}`,
        shippingAddress: {
          address: formData.address,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode,
        },
        items: [
          {
            id: 'auto-tite-tool',
            name: 'Auto-Tite Professional Tool',
            price: 199,
            quantity: 2,
          }
        ],
        subtotal: '398.00',
        shipping: '0.00',
        tax: '31.84',
        total: '429.84',
        specialInstructions: formData.specialInstructions || null,
      };

      const response = await apiRequest("POST", "/api/orders", orderPayload);
      const order = await response.json();
      
      setOrderData(order);
      setShowStripeCheckout(true);
    } catch (error) {
      console.error('Error creating order:', error);
      toast({
        title: "Order Creation Failed",
        description: "Unable to create order. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handlePaymentSuccess = (orderId: string) => {
    setOrderComplete(true);
    setShowStripeCheckout(false);
    // Clear URL params
    setLocation('/checkout');
  };

  const handlePaymentCancel = () => {
    setShowStripeCheckout(false);
    // Order exists but payment was cancelled - could implement cleanup here
  };

  const handleBackToShopping = () => {
    setLocation('/');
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
                  <p className="font-medium">Order Number: <span data-testid="order-number">{orderData?.orderNumber || 'Loading...'}</span></p>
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

  if (showStripeCheckout && orderData) {
    return (
      <div className="min-h-screen bg-background">
        <Header cartItemCount={0} />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Complete Payment</h1>
            <p className="text-muted-foreground">Secure payment processing powered by Stripe</p>
          </div>

          <StripeCheckout
            orderData={orderData}
            onSuccess={handlePaymentSuccess}
            onCancel={handlePaymentCancel}
          />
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