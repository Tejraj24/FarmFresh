import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, CheckCircle, CreditCard, Truck, MapPin } from "lucide-react";

const Checkout = () => {
  const { items, totalPrice, clearCart } = useCart();
  const { user, loading: authLoading } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    businessName: "",
    contactName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
    notes: "",
  });

  const deliveryCharge = totalPrice >= 2000 ? 0 : 100;
  const finalTotal = totalPrice + deliveryCharge;

  // Redirect to auth if not logged in
  useEffect(() => {
    if (!authLoading && !user && items.length > 0) {
      toast({
        variant: "destructive",
        title: "Please sign in",
        description: "You need to be signed in to checkout.",
      });
      navigate("/auth");
    }
  }, [user, authLoading, items.length, navigate, toast]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Verify user is authenticated
    if (!user) {
      toast({
        variant: "destructive",
        title: "Please sign in",
        description: "You need to be signed in to complete your order.",
      });
      navigate("/auth");
      return;
    }

    setIsProcessing(true);

    try {
      // Create order in database
      const orderNotes = `Business: ${formData.businessName}\nContact: ${formData.contactName}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nAddress: ${formData.address}, ${formData.city} - ${formData.pincode}\n${formData.notes ? `Notes: ${formData.notes}` : ''}`;
      
      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert({
          user_id: user.id,
          status: 'pending',
          total_amount: finalTotal,
          notes: orderNotes
        })
        .select()
        .single();

      if (orderError) throw orderError;

      // Create order items
      const orderItems = items.map(item => ({
        order_id: order.id,
        product_id: null,
        product_name: item.name,
        quantity: item.quantity,
        unit_price: item.price
      }));

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems);

      if (itemsError) throw itemsError;

      setOrderId(order.id);
      setOrderComplete(true);
      clearCart();

      toast({
        title: "Order Placed Successfully!",
        description: "You will receive a confirmation email shortly.",
      });
    } catch (error) {
      console.error('Order creation failed:', error);
      toast({
        variant: "destructive",
        title: "Order failed",
        description: "There was an error processing your order. Please try again.",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  if (items.length === 0 && !orderComplete) {
    return (
      <div className="min-h-screen bg-background pt-24 pb-12">
        <div className="container mx-auto px-4">
          <div className="max-w-lg mx-auto text-center py-20">
            <h1 className="font-serif text-3xl font-bold text-foreground mb-4">
              Your cart is empty
            </h1>
            <p className="text-muted-foreground mb-6">
              Add some products to your cart before checkout.
            </p>
            <Button variant="hero" onClick={() => navigate("/")}>
              Browse Products
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (orderComplete) {
    return (
      <div className="min-h-screen bg-background pt-24 pb-12">
        <div className="container mx-auto px-4">
          <div className="max-w-lg mx-auto text-center py-20 animate-fade-up">
            <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-primary" />
            </div>
            <h1 className="font-serif text-3xl font-bold text-foreground mb-4">
              Order Confirmed!
            </h1>
            <p className="text-muted-foreground mb-2">
              Thank you for your order. Your order ID is:
            </p>
            <p className="text-xl font-bold text-primary mb-6">
              #{orderId ? orderId.slice(0, 8).toUpperCase() : 'N/A'}
            </p>
            <p className="text-muted-foreground mb-8">
              We'll send you an email confirmation with delivery details shortly.
            </p>
            <Button variant="hero" onClick={() => navigate("/")}>
              Continue Shopping
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-24 pb-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Shop
          </button>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
            Checkout
          </h1>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-4 mb-12">
          {[
            { num: 1, label: "Delivery", icon: MapPin },
            { num: 2, label: "Payment", icon: CreditCard },
            { num: 3, label: "Confirm", icon: Truck },
          ].map((s, i) => (
            <div key={s.num} className="flex items-center">
              <div
                className={`flex items-center gap-2 px-4 py-2 rounded-full transition-colors ${
                  step >= s.num
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                <s.icon className="w-4 h-4" />
                <span className="hidden sm:inline font-medium">{s.label}</span>
              </div>
              {i < 2 && (
                <div
                  className={`w-8 h-0.5 mx-2 ${
                    step > s.num ? "bg-primary" : "bg-muted"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmitOrder}>
              {/* Step 1: Delivery Info */}
              {step === 1 && (
                <div className="bg-card p-6 md:p-8 rounded-2xl shadow-card animate-fade-up">
                  <h2 className="font-serif text-2xl font-semibold text-foreground mb-6">
                    Delivery Information
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        Business Name *
                      </label>
                      <Input
                        name="businessName"
                        placeholder="Restaurant / Hotel Name"
                        value={formData.businessName}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        Contact Person *
                      </label>
                      <Input
                        name="contactName"
                        placeholder="Your Name"
                        value={formData.contactName}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        Email *
                      </label>
                      <Input
                        type="email"
                        name="email"
                        placeholder="business@email.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        Phone *
                      </label>
                      <Input
                        name="phone"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        Delivery Address *
                      </label>
                      <Textarea
                        name="address"
                        placeholder="Full address with landmark"
                        rows={3}
                        value={formData.address}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        City *
                      </label>
                      <Input
                        name="city"
                        placeholder="City"
                        value={formData.city}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        PIN Code *
                      </label>
                      <Input
                        name="pincode"
                        placeholder="400001"
                        value={formData.pincode}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        Delivery Notes (Optional)
                      </label>
                      <Textarea
                        name="notes"
                        placeholder="Any special instructions for delivery..."
                        rows={2}
                        value={formData.notes}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                  <Button
                    type="button"
                    variant="hero"
                    size="lg"
                    className="w-full mt-6"
                    onClick={() => setStep(2)}
                  >
                    Continue to Payment
                  </Button>
                </div>
              )}

              {/* Step 2: Payment */}
              {step === 2 && (
                <div className="bg-card p-6 md:p-8 rounded-2xl shadow-card animate-fade-up">
                  <h2 className="font-serif text-2xl font-semibold text-foreground mb-6">
                    Payment Method
                  </h2>
                  <div className="space-y-4">
                    <label className="flex items-center gap-4 p-4 border-2 border-primary rounded-xl cursor-pointer bg-primary/5">
                      <input
                        type="radio"
                        name="payment"
                        value="online"
                        defaultChecked
                        className="w-5 h-5 text-primary"
                      />
                      <div className="flex-1">
                        <p className="font-semibold text-foreground">Pay Online</p>
                        <p className="text-sm text-muted-foreground">
                          Credit/Debit Card, UPI, Net Banking
                        </p>
                      </div>
                      <CreditCard className="w-6 h-6 text-primary" />
                    </label>
                    <label className="flex items-center gap-4 p-4 border-2 border-border rounded-xl cursor-pointer hover:border-primary/50 transition-colors">
                      <input
                        type="radio"
                        name="payment"
                        value="cod"
                        className="w-5 h-5 text-primary"
                      />
                      <div className="flex-1">
                        <p className="font-semibold text-foreground">Cash on Delivery</p>
                        <p className="text-sm text-muted-foreground">
                          Pay when your order arrives
                        </p>
                      </div>
                    </label>
                  </div>
                  <div className="flex gap-4 mt-6">
                    <Button
                      type="button"
                      variant="outline"
                      size="lg"
                      className="flex-1"
                      onClick={() => setStep(1)}
                    >
                      Back
                    </Button>
                    <Button
                      type="button"
                      variant="hero"
                      size="lg"
                      className="flex-1"
                      onClick={() => setStep(3)}
                    >
                      Review Order
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 3: Review & Confirm */}
              {step === 3 && (
                <div className="bg-card p-6 md:p-8 rounded-2xl shadow-card animate-fade-up">
                  <h2 className="font-serif text-2xl font-semibold text-foreground mb-6">
                    Review Your Order
                  </h2>
                  
                  <div className="space-y-4 mb-6">
                    <div className="p-4 bg-muted/50 rounded-xl">
                      <h3 className="font-semibold text-foreground mb-2">Delivery Address</h3>
                      <p className="text-muted-foreground text-sm">
                        {formData.businessName}<br />
                        {formData.address}<br />
                        {formData.city} - {formData.pincode}<br />
                        {formData.phone}
                      </p>
                    </div>
                    
                    <div className="p-4 bg-muted/50 rounded-xl">
                      <h3 className="font-semibold text-foreground mb-2">Order Items</h3>
                      <div className="space-y-2">
                        {items.map((item) => (
                          <div key={item.id} className="flex justify-between text-sm">
                            <span className="text-muted-foreground">
                              {item.name} x {item.quantity}
                            </span>
                            <span className="font-medium text-foreground">
                              ₹{item.price * item.quantity}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button
                      type="button"
                      variant="outline"
                      size="lg"
                      className="flex-1"
                      onClick={() => setStep(2)}
                    >
                      Back
                    </Button>
                    <Button
                      type="submit"
                      variant="hero"
                      size="lg"
                      className="flex-1"
                      disabled={isProcessing}
                    >
                      {isProcessing ? "Processing..." : `Pay ₹${finalTotal}`}
                    </Button>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card p-6 rounded-2xl shadow-card sticky top-24">
              <h3 className="font-serif text-xl font-semibold text-foreground mb-4">
                Order Summary
              </h3>
              
              <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 object-cover rounded-lg"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {item.quantity} x ₹{item.price}
                      </p>
                    </div>
                    <p className="text-sm font-semibold text-foreground">
                      ₹{item.price * item.quantity}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-border pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="text-foreground">₹{totalPrice}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Delivery</span>
                  <span className={deliveryCharge === 0 ? "text-primary font-medium" : "text-foreground"}>
                    {deliveryCharge === 0 ? "Free" : `₹${deliveryCharge}`}
                  </span>
                </div>
                <div className="flex justify-between text-lg font-bold border-t border-border pt-3 mt-3">
                  <span className="text-foreground">Total</span>
                  <span className="text-primary">₹{finalTotal}</span>
                </div>
              </div>

              {deliveryCharge > 0 && (
                <p className="text-xs text-muted-foreground text-center mt-4">
                  Add ₹{2000 - totalPrice} more for free delivery
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
