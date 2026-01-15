import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/hooks/use-cart";

type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
};

const PRODUCTS: Product[] = [
  {
    id: "mba-notebook",
    name: "MBA Notebook",
    description: "Hardcover notebook with lined pages for case notes.",
    price: 18,
    category: "Essentials",
    image: "/placeholder.svg",
  },
  {
    id: "executive-pen",
    name: "Executive Pen",
    description: "Smooth writing metal pen with premium grip.",
    price: 24,
    category: "Essentials",
    image: "/placeholder.svg",
  },
  {
    id: "study-pack",
    name: "Study Pack",
    description: "Highlighters, sticky tabs, and index cards.",
    price: 32,
    category: "Supplies",
    image: "/placeholder.svg",
  },
  {
    id: "mba-mug",
    name: "MBA Mug",
    description: "Ceramic mug for late-night study sessions.",
    price: 16,
    category: "Merch",
    image: "/placeholder.svg",
  },
  {
    id: "presentation-remote",
    name: "Presentation Remote",
    description: "Wireless clicker with laser pointer.",
    price: 45,
    category: "Tech",
    image: "/placeholder.svg",
  },
  {
    id: "campus-tote",
    name: "Campus Tote",
    description: "Durable canvas tote for books and gear.",
    price: 28,
    category: "Merch",
    image: "/placeholder.svg",
  },
];

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);

const Shop = () => {
  const { addItem, totalItems } = useCart();

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-5">
          <div>
            <p className="text-xs uppercase tracking-widest text-muted-foreground">MBA Shop</p>
            <h1 className="text-2xl font-semibold text-foreground">Featured Supplies</h1>
          </div>
          <Button asChild variant="outline" className="gap-2">
            <Link to="/cart">
              <ShoppingCart className="h-4 w-4" />
              Cart ({totalItems})
            </Link>
          </Button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((product) => (
            <Card key={product.id} className="flex h-full flex-col">
              <CardHeader className="space-y-3">
                <div className="overflow-hidden rounded-lg border border-border bg-muted/40">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-40 w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="space-y-2">
                  <Badge variant="secondary">{product.category}</Badge>
                  <CardTitle className="text-lg">{product.name}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                {product.description}
              </CardContent>
              <CardFooter className="mt-auto flex items-center justify-between">
                <span className="text-base font-semibold text-foreground">
                  {formatCurrency(product.price)}
                </span>
                <Button
                  onClick={() =>
                    addItem({
                      id: product.id,
                      name: product.name,
                      price: product.price,
                      image: product.image,
                    })
                  }
                >
                  Add to cart
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Shop;
