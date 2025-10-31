import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Eye } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";
import { Product } from "@/contexts/CartContext";
import { useNavigate } from "react-router-dom";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <Card 
      className="overflow-hidden transition-all duration-300 hover:shadow-[var(--shadow-card)] border-border/50 cursor-pointer"
      onClick={handleCardClick}
    >
      <div className="aspect-square overflow-hidden bg-muted relative group">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        <Badge 
          className="absolute bottom-2 left-2 bg-background/70 backdrop-blur-sm border-border/30 text-[10px] md:text-xs px-2 py-0.5"
          variant="outline"
        >
          <Eye className="w-2.5 h-2.5 md:w-3 md:h-3 mr-1" />
          Tap to view
        </Badge>
      </div>
      
      <div className="p-3 md:p-6 space-y-2 md:space-y-4">
        <div>
          <h3 className="text-base md:text-xl font-semibold mb-1 md:mb-2">{product.name}</h3>
          <p className="text-muted-foreground text-xs md:text-sm line-clamp-2">{product.description}</p>
        </div>
        
        <div className="flex flex-col md:flex-row md:items-center md:justify-between pt-2 md:pt-4 border-t border-border/50 gap-2 md:gap-0">
          <div>
            <p className="text-lg md:text-2xl font-bold text-primary">
              R {product.price.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
            <p className="text-xs text-muted-foreground">ZAR</p>
          </div>
          
          <Button 
            onClick={handleAddToCart}
            size="sm"
            className="bg-gradient-to-r from-primary to-[hsl(var(--primary-glow))] hover:opacity-90 transition-opacity shadow-[var(--shadow-elegant)] w-full md:w-auto text-xs md:text-sm"
          >
            <ShoppingCart className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2" />
            Add to Cart
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default ProductCard;
