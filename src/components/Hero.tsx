import { ShoppingBag } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-[image:var(--gradient-hero)]" />
      
      <div className="container relative z-10 px-4 py-20 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-primary/10 border border-primary/20">
          <ShoppingBag className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-primary">Premium South African Store</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
          Quality Products,
          <br />
          Secure Payments
        </h1>
        
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
          Shop with confidence using PayFast secure payment gateway. All prices in South African Rand.
        </p>
      </div>
    </section>
  );
};

export default Hero;
