import { Button } from "@/components/ui/button";
import { ShoppingCart, Star, Check } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useState } from "react";

const products = [
  {
    id: 1,
    name: "Fresh Tomatoes",
    category: "Fruits",
    price: 45,
    unit: "kg",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1546470427-227c7b3f8fc9?w=400&h=300&fit=crop",
    badge: "Bestseller",
  },
  {
    id: 2,
    name: "Green Capsicum",
    category: "Vegetables",
    price: 60,
    unit: "kg",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400&h=300&fit=crop",
  },
  {
    id: 3,
    name: "Fresh Spinach",
    category: "Leafy Greens",
    price: 35,
    unit: "bunch",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&h=300&fit=crop",
    badge: "Organic",
  },
  {
    id: 4,
    name: "Carrots",
    category: "Root Vegetables",
    price: 40,
    unit: "kg",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&h=300&fit=crop",
  },
  {
    id: 5,
    name: "Fresh Onions",
    category: "Vegetables",
    price: 30,
    unit: "kg",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400&h=300&fit=crop",
  },
  {
    id: 6,
    name: "Potatoes",
    category: "Root Vegetables",
    price: 25,
    unit: "kg",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1518977676601-b53f82ber?w=400&h=300&fit=crop",
    badge: "Farm Fresh",
  },
];

const Products = () => {
  const { addToCart } = useCart();
  const [addedItems, setAddedItems] = useState<number[]>([]);

  const handleAddToCart = (product: typeof products[0]) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      unit: product.unit,
      image: product.image,
    });
    
    setAddedItems((prev) => [...prev, product.id]);
    setTimeout(() => {
      setAddedItems((prev) => prev.filter((id) => id !== product.id));
    }, 1500);
  };

  return (
    <section id="products" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-up">
          <span className="inline-block px-4 py-1 rounded-full bg-fresh-light text-primary text-sm font-medium mb-4">
            Our Products
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Fresh From the Farm
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Premium quality vegetables sourced directly from local farmers. 
            Perfect for your restaurant's culinary needs.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {products.map((product, index) => {
            const isAdded = addedItems.includes(product.id);
            
            return (
              <div
                key={product.id}
                className="group bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {product.badge && (
                    <span className="absolute top-3 left-3 px-3 py-1 bg-accent text-accent-foreground text-xs font-semibold rounded-full">
                      {product.badge}
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-center gap-1 mb-2">
                    <Star className="w-4 h-4 fill-accent text-accent" />
                    <span className="text-sm font-medium text-foreground">{product.rating}</span>
                    <span className="text-sm text-muted-foreground">• {product.category}</span>
                  </div>
                  
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                    {product.name}
                  </h3>

                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-bold text-primary">₹{product.price}</span>
                      <span className="text-muted-foreground">/{product.unit}</span>
                    </div>
                    <Button
                      variant={isAdded ? "accent" : "default"}
                      size="sm"
                      className="gap-2"
                      onClick={() => handleAddToCart(product)}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4" />
                          Added
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="w-4 h-4" />
                          Add
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            View All Products
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Products;
