import { useState } from "react";
import { Plus, PackageX } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { AppLayout } from "@/components/layout/AppLayout";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductDialog } from "@/components/products/ProductDialog";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { 
  useListProducts, 
  useDeleteProduct, 
  getListProductsQueryKey, 
  type Product 
} from "@workspace/api-client-react";

export default function Dashboard() {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: products, isLoading, isError } = useListProducts();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const deleteMut = useDeleteProduct({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListProductsQueryKey() });
        toast({ title: "Product deleted successfully" });
      },
      onError: (err: any) => {
        toast({ variant: "destructive", title: "Failed to delete", description: err.message });
      }
    }
  });

  const handleEdit = (product: Product) => {
    setSelectedProduct(product);
    setDialogOpen(true);
  };

  const handleCreate = () => {
    setSelectedProduct(null);
    setDialogOpen(true);
  };

  const handleDelete = (product: Product) => {
    if (confirm(`Are you sure you want to delete "${product.name}"?`)) {
      deleteMut.mutate({ id: product.id });
    }
  };

  return (
    <AppLayout>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Catalog</h1>
          <p className="text-muted-foreground mt-1 text-lg">Discover our premium selection</p>
        </div>
        
        {isAdmin && (
          <button
            onClick={handleCreate}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold bg-gradient-to-r from-primary to-blue-600 text-white shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
          >
            <Plus className="w-5 h-5" />
            Add Product
          </button>
        )}
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="animate-pulse bg-card border border-border/50 rounded-2xl h-[340px] flex flex-col">
              <div className="h-48 bg-muted/50 rounded-t-2xl"></div>
              <div className="p-5 space-y-3">
                <div className="h-5 bg-muted/60 rounded w-3/4"></div>
                <div className="h-4 bg-muted/40 rounded w-full"></div>
                <div className="h-6 bg-muted/60 rounded w-1/3 mt-4"></div>
              </div>
            </div>
          ))}
        </div>
      ) : isError ? (
        <div className="text-center py-20 bg-card rounded-2xl border border-destructive/20 shadow-sm">
          <p className="text-destructive font-medium">Failed to load products. Please try again.</p>
        </div>
      ) : products?.length === 0 ? (
        <div className="text-center py-24 bg-card rounded-2xl border border-border shadow-sm flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
            <PackageX className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-display font-bold text-foreground">No products found</h3>
          <p className="text-muted-foreground mt-2 max-w-sm">
            {isAdmin ? "Get started by adding your first product to the catalog." : "Check back later for new arrivals!"}
          </p>
          {isAdmin && (
            <button onClick={handleCreate} className="mt-6 text-primary font-medium hover:underline">
              Create a product now
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products?.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isAdmin={isAdmin}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {/* Admin modal for product create/edit */}
      <ProductDialog
        isOpen={dialogOpen}
        onClose={() => setDialogOpen(false)}
        product={selectedProduct}
      />
    </AppLayout>
  );
}
