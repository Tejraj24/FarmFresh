import { ClipboardList, CreditCard, Truck, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    title: "Browse & Select",
    description: "Explore our wide range of fresh vegetables and add items to your cart based on your kitchen's needs.",
    color: "bg-primary",
  },
  {
    icon: CreditCard,
    title: "Easy Checkout",
    description: "Complete your order with our secure payment gateway. We accept all major payment methods.",
    color: "bg-accent",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Get your order delivered fresh to your doorstep. Same-day delivery available for early orders.",
    color: "bg-primary",
  },
  {
    icon: CheckCircle,
    title: "Cook & Enjoy",
    description: "Receive farm-fresh vegetables ready for your kitchen. Quality guaranteed on every order.",
    color: "bg-accent",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 bg-secondary/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-up">
          <span className="inline-block px-4 py-1 rounded-full bg-fresh-light text-primary text-sm font-medium mb-4">
            Simple Process
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Ordering fresh vegetables for your business has never been easier. 
            Follow these simple steps to get started.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line - Desktop */}
          <div className="hidden lg:block absolute top-24 left-1/2 transform -translate-x-1/2 w-3/4 h-0.5 bg-border" />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className="relative text-center animate-fade-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Step Number */}
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full bg-background border-2 border-primary text-xs font-bold text-primary flex items-center justify-center z-10">
                  {index + 1}
                </div>
                
                {/* Icon */}
                <div className={`w-20 h-20 mx-auto mb-6 rounded-2xl ${step.color} flex items-center justify-center shadow-lg`}>
                  <step.icon className="w-10 h-10 text-primary-foreground" />
                </div>
                
                {/* Content */}
                <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
