import { Leaf, Clock, Truck, BadgeCheck, HeartHandshake, Percent } from "lucide-react";

const benefits = [
  {
    icon: Leaf,
    title: "100% Fresh",
    description: "All vegetables are sourced directly from trusted local farms, ensuring maximum freshness.",
  },
  {
    icon: Clock,
    title: "Same Day Delivery",
    description: "Order before 8 AM and get your fresh produce delivered by 10 AM the same day.",
  },
  {
    icon: BadgeCheck,
    title: "Quality Assured",
    description: "Rigorous quality checks at every step from farm to your kitchen doorstep.",
  },
  {
    icon: Truck,
    title: "Free Delivery",
    description: "Enjoy free delivery on all orders above ₹2000. No hidden charges.",
  },
  {
    icon: HeartHandshake,
    title: "Dedicated Support",
    description: "24/7 customer support to assist you with orders, queries, and concerns.",
  },
  {
    icon: Percent,
    title: "Bulk Discounts",
    description: "Special pricing for bulk orders. The more you order, the more you save.",
  },
];

const WhyUs = () => {
  return (
    <section id="why-us" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="animate-fade-up">
            <span className="inline-block px-4 py-1 rounded-full bg-fresh-light text-primary text-sm font-medium mb-4">
              Why Choose Us
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              The Preferred Choice for{" "}
              <span className="text-gradient">500+ Businesses</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              We understand the unique needs of hotels, cafes, and restaurants. 
              That's why we've built a service that prioritizes freshness, reliability, and value.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 sm:gap-6">
              <div className="text-center p-3 sm:p-4 bg-card rounded-xl shadow-card">
                <p className="text-xl sm:text-3xl font-bold text-primary">500+</p>
                <p className="text-xs sm:text-sm text-muted-foreground">Happy Clients</p>
              </div>
              <div className="text-center p-3 sm:p-4 bg-card rounded-xl shadow-card">
                <p className="text-xl sm:text-3xl font-bold text-primary">15K+</p>
                <p className="text-xs sm:text-sm text-muted-foreground">Orders Delivered</p>
              </div>
              <div className="text-center p-3 sm:p-4 bg-card rounded-xl shadow-card">
                <p className="text-xl sm:text-3xl font-bold text-primary">98%</p>
                <p className="text-xs sm:text-sm text-muted-foreground">Satisfaction Rate</p>
              </div>
            </div>
          </div>

          {/* Right - Benefits Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="p-6 bg-card rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300 animate-fade-up group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <benefit.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
