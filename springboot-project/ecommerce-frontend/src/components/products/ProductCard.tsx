import { Edit2, Trash2, Package } from "lucide-react";
import type { Product } from "@workspace/api-client-react";

interface ProductCardProps {
  product: Product;
  isAdmin: boolean;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

export function ProductCard({ product, isAdmin, onEdit, onDelete }: ProductCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);
  };

  return (
    <div className="group bg-card rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20 transition-all duration-300 flex flex-col h-full">
      <div className="aspect-[4/3] bg-muted relative overflow-hidden">
        {/* Placeholder gradient background to simulate product image */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
          <Package className="w-16 h-16 text-slate-300 transform group-hover:scale-110 transition-transform duration-500" />
        </div>

        {/* Admin Controls Layer */}
        {isAdmin && (
          <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <button
              onClick={() => onEdit(product)}
              className="p-2.5 bg-white/95 backdrop-blur-sm rounded-xl hover:bg-white text-blue-600 shadow-lg hover:scale-105 active:scale-95 transition-all"
              title="Edit Product"
            >
              <Edit2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(product)}
              className="p-2.5 bg-white/95 backdrop-blur-sm rounded-xl hover:bg-white text-destructive shadow-lg hover:scale-105 active:scale-95 transition-all"
              title="Delete Product"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <h3 className="font-display font-bold text-lg text-foreground line-clamp-1">
          {product.name}
        </h3>
        <p className="text-muted-foreground text-sm mt-1.5 line-clamp-2 flex-1 leading-relaxed">
          {product.description || "No description provided for this product."}
        </p>
        <div className="mt-5 pt-4 border-t border-border flex items-center justify-between">
          <span className="font-bold text-xl text-foreground">
            {formatPrice(product.price)}
          </span>
          {/* Faux add to cart button for users */}
          {!isAdmin && (
            <button className="px-4 py-2 text-sm font-semibold rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors">
              View
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
