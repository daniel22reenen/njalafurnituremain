import { useState } from "react";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import { initiatePayFastPayment, PAYFAST_CONFIG } from "@/utils/payfast";
import { toast } from "sonner";
import { Sparkles, Package, Zap } from "lucide-react";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

const Index = () => {
  const products: Product[] = [
    {
      id: "prod_001",
      name: "Premium Starter Pack",
      description: "Everything you need to get started with our premium service. Includes full access and support.",
      price: 499.00,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=800&fit=crop",
      category: "Digital Products",
    },
    {
      id: "prod_002",
      name: "Professional Bundle",
      description: "Our most popular package for professionals. Unlock advanced features and priority support.",
      price: 999.00,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop",
      category: "Digital Products",
    },
    {
      id: "prod_003",
      name: "Enterprise Solution",
      description: "Complete enterprise solution with dedicated support, custom integration, and unlimited access.",
      price: 2499.00,
      image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&h=800&fit=crop",
      category: "Digital Products",
    },
  ];

  const handlePurchase = (product: Product) => {
    const currentUrl = window.location.origin;
    
    const paymentData = {
      merchant_id: PAYFAST_CONFIG.merchant_id,
      merchant_key: PAYFAST_CONFIG.merchant_key,
      return_url: `${currentUrl}/payment-success`,
      cancel_url: `${currentUrl}/payment-cancelled`,
      notify_url: `${currentUrl}/payment-notify`,
      item_name: product.name,
      item_description: product.description,
      amount: product.price.toFixed(2),
      custom_str1: product.id,
    };

    toast.info("Redirecting to PayFast secure checkout...");
    
    // Initiate PayFast payment
    setTimeout(() => {
      initiatePayFastPayment(paymentData);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-background">
      <Hero />
      
      {/* Features Section */}
      <section className="py-16 border-y border-border/50 bg-card/30">
        <div className="container px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-3">
              <div className="w-12 h-12 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg">Secure Payments</h3>
              <p className="text-muted-foreground text-sm">PayFast certified secure payment processing</p>
            </div>
            
            <div className="text-center space-y-3">
              <div className="w-12 h-12 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                <Package className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg">Fast Delivery</h3>
              <p className="text-muted-foreground text-sm">Instant access to digital products</p>
            </div>
            
            <div className="text-center space-y-3">
              <div className="w-12 h-12 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg">24/7 Support</h3>
              <p className="text-muted-foreground text-sm">Round the clock customer service</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20">
        <div className="container px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Our Products</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Choose the perfect package for your needs. All prices in South African Rand.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8 bg-card/30">
        <div className="container px-4 text-center text-muted-foreground text-sm">
          <p>Secure payments powered by PayFast • All prices in ZAR (South African Rand)</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
