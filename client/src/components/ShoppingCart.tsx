import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

interface ShoppingCartProps {
  isOpen?: boolean;
  onClose?: () => void;
  items?: CartItem[];
  onUpdateQuantity?: (id: string, quantity: number) => void;
  onRemoveItem?: (id: string) => void;
  onCheckout?: () => void;
  trigger?: React.ReactNode;
}

export default function ShoppingCart({
  isOpen = false,
  onClose,
  items = [],
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  trigger
}: ShoppingCartProps) {
  const [internalOpen, setInternalOpen] = useState(isOpen);

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal >= 150 ? 0 : 15;
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + shipping + tax;

  const handleClose = () => {
    setInternalOpen(false);
    onClose?.();
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      onRemoveItem?.(id);
    } else {
      onUpdateQuantity?.(id, quantity);
    }
    console.log(`Updated quantity for ${id}: ${quantity}`);
  };

  const handleRemoveItem = (id: string) => {
    onRemoveItem?.(id);
    console.log(`Removed item: ${id}`);
  };

  const handleCheckout = () => {
    onCheckout?.();
    console.log('Proceeding to checkout');
  };

  const cartContent = (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="border-b pb-4 mb-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Shopping Cart</h2>
          <Badge variant="secondary" data-testid="cart-item-count">
            {items.reduce((sum, item) => sum + item.quantity, 0)} items
          </Badge>
        </div>
      </div>

      {/* Cart Items */}
      <div className="flex-1 overflow-y-auto space-y-4">
        {items.length === 0 ? (
          <div className="text-center py-12">
            <ShoppingBag className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">Your cart is empty</p>
          </div>
        ) : (
          items.map((item) => (
            <Card key={item.id}>
              <CardContent className="p-4">
                <div className="flex gap-4">
                  {item.image && (
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                  )}
                  <div className="flex-1">
                    <h3 className="font-medium text-foreground" data-testid={`item-name-${item.id}`}>
                      {item.name}
                    </h3>
                    <p className="text-muted-foreground text-sm">${item.price}</p>
                    
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 mt-2">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                        data-testid={`decrease-${item.id}`}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="min-w-8 text-center" data-testid={`quantity-${item.id}`}>
                        {item.quantity}
                      </span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                        data-testid={`increase-${item.id}`}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 ml-auto"
                        onClick={() => handleRemoveItem(item.id)}
                        data-testid={`remove-${item.id}`}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium" data-testid={`item-total-${item.id}`}>
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Order Summary */}
      {items.length > 0 && (
        <div className="border-t pt-4 mt-4 space-y-3">
          <div className="flex justify-between text-sm">
            <span>Subtotal:</span>
            <span data-testid="subtotal">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Shipping:</span>
            <span data-testid="shipping">
              {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
            </span>
          </div>
          {shipping === 0 && (
            <p className="text-xs text-green-600">
              🎉 Free shipping on orders over $150!
            </p>
          )}
          <div className="flex justify-between text-sm">
            <span>Tax:</span>
            <span data-testid="tax">${tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-semibold text-lg border-t pt-2">
            <span>Total:</span>
            <span data-testid="total">${total.toFixed(2)}</span>
          </div>
          
          <Button
            className="w-full bg-safety-orange hover:bg-safety-orange/90 text-white border-0"
            onClick={handleCheckout}
            data-testid="button-checkout"
          >
            Proceed to Checkout
          </Button>
        </div>
      )}
    </div>
  );

  if (trigger) {
    return (
      <Sheet open={internalOpen} onOpenChange={setInternalOpen}>
        <SheetTrigger asChild>
          {trigger}
        </SheetTrigger>
        <SheetContent className="w-[400px] sm:w-[540px]">
          <SheetHeader>
            <SheetTitle>Shopping Cart</SheetTitle>
            <SheetDescription>
              Review your items before checkout
            </SheetDescription>
          </SheetHeader>
          <div className="mt-6 h-[calc(100vh-120px)]">
            {cartContent}
          </div>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Shopping Cart</CardTitle>
      </CardHeader>
      <CardContent>
        {cartContent}
      </CardContent>
    </Card>
  );
}