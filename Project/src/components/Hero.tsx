import { Button } from "@/components/ui/button";
import { ArrowRight, Truck, Clock, Shield } from "lucide-react";

const Hero = () => {
  const badges = [
    { icon: Truck, text: "Free Delivery" },
    { icon: Clock, text: "Same Day" },
    { icon: Shield, text: "Quality Assured" },
  ];

  return (
    <section id="home" className="relative min-h-screen bg-hero-gradient pt-20 overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left animate-fade-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-fresh-light border border-primary/20 mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-medium text-primary">Trusted by 500+ Restaurants</span>
            </div>
            
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              Farm Fresh Vegetables for Your{" "}
              <span className="text-gradient">Business</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0">
              Premium quality vegetables delivered directly from farms to your kitchen. 
              Serving hotels, cafes, and restaurants with fresh produce daily.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <Button variant="hero" size="xl">
                Start Ordering
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button variant="heroOutline" size="xl">
                View Products
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-6 justify-center lg:justify-start">
              {badges.map((badge, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-muted-foreground"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <badge.icon className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium">{badge.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative animate-fade-in" style={{ animationDelay: "200ms" }}>
            <div className="relative z-10">
              <img
                src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&h=600&fit=crop"
                alt="Fresh vegetables arrangement"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
              
              {/* Floating Card */}
              <div className="absolute -bottom-4 -left-2 sm:-bottom-6 sm:-left-6 bg-card p-3 sm:p-4 rounded-xl shadow-card animate-float">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Truck className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-semibold text-foreground">Daily Deliveries</p>
                    <p className="text-xs text-muted-foreground">5 AM - 10 AM Slot</p>
                  </div>
                </div>
              </div>

              {/* Stats Card */}
              <div className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 bg-card p-3 sm:p-4 rounded-xl shadow-card">
                <p className="text-xl sm:text-2xl font-bold text-primary">98%</p>
                <p className="text-xs text-muted-foreground">Customer Satisfaction</p>
              </div>
            </div>
            
            {/* Background Shape */}
            <div className="absolute inset-0 bg-primary/10 rounded-2xl transform rotate-3 -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
