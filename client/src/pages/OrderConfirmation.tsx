import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowLeft, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function OrderConfirmation() {
  const [orderData, setOrderData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  useEffect(() => {
    // Get order ID from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const orderId = urlParams.get('order_id');
    
    if (orderId) {
      fetchOrderConfirmation(orderId);
    } else {
      setIsLoading(false);
      toast({
        title: "Invalid Order",
        description: "No order ID provided.",
        variant: "destructive",
      });
    }
  }, [toast]);

  const fetchOrderConfirmation = async (orderId: string) => {
    try {
      const response = await apiRequest("GET", `/api/orders/${orderId}/confirmation`);
      const data = await response.json();
      
      setOrderData(data.order);
    } catch (error) {
      console.error('Error fetching order confirmation:', error);
      toast({
        title: "Order Not Found",
        description: "Unable to find your order. Please contact support.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToShopping = () => {
    setLocation('/');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header cartItemCount={0} />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-2xl mx-auto text-center">
            <Card>
              <CardContent className="flex items-center justify-center py-12">
                <div className="text-center">
                  <Loader2 className="w-8 h-8 mx-auto mb-4 animate-spin" />
                  <p>Loading order confirmation...</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        
        <Footer />
      </div>
    );
  }

  if (!orderData) {
    return (
      <div className="min-h-screen bg-background">
        <Header cartItemCount={0} />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-2xl mx-auto text-center">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-destructive">Order Not Found</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  We couldn't find your order. Please check your email for confirmation details 
                  or contact our support team.
                </p>
                
                <Button
                  onClick={handleBackToShopping}
                  className="mt-6"
                  data-testid="button-back-to-shopping"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Shopping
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
                <p className="font-medium">
                  Order Number: <span data-testid="order-number">{orderData.orderNumber}</span>
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Status: <span className="capitalize font-medium">{orderData.status}</span>
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  You will receive a confirmation email shortly with tracking information.
                </p>
              </div>

              {/* Order Details */}
              <div className="text-left bg-card p-4 rounded-lg border">
                <h3 className="font-semibold mb-3">Order Details</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Customer:</span>
                    <span>{orderData.customerName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Email:</span>
                    <span>{orderData.customerEmail}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>${orderData.subtotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping:</span>
                    <span>{orderData.shipping === "0.00" ? "FREE" : `$${orderData.shipping}`}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax:</span>
                    <span>${orderData.tax}</span>
                  </div>
                  <div className="flex justify-between font-semibold border-t pt-2">
                    <span>Total:</span>
                    <span>${orderData.total}</span>
                  </div>
                </div>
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