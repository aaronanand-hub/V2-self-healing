import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const CartPage = () => {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center space-y-6">
        <h1 className="font-display text-5xl">Added to Cart</h1>
        <p className="text-muted-foreground">Item has been added to your cart!</p>
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-primary hover:underline font-body"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </div>
    </main>
  );
};

export default CartPage;
