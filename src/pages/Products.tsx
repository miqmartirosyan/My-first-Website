import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { products, categories, getProductsByCategory, searchProducts } from "@/data/products";

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  
  const activeCategory = searchParams.get("category") || "all";

  const filteredProducts = useMemo(() => {
    let result = activeCategory === "all" ? products : getProductsByCategory(activeCategory);
    if (searchQuery) {
      result = searchProducts(searchQuery).filter(
        (p) => activeCategory === "all" || p.category === activeCategory
      );
    }
    return result;
  }, [activeCategory, searchQuery]);

  const handleCategoryChange = (slug: string) => {
    if (slug === "all") {
      searchParams.delete("category");
    } else {
      searchParams.set("category", slug);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-28 pb-20">
        <div className="container-custom">
          {/* Page Header */}
          <div className="mb-12">
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">Products</h1>
            <p className="text-muted-foreground">
              Showing {filteredProducts.length} of {products.length} products
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <aside className="lg:w-64 flex-shrink-0">
              {/* Search */}
              <div className="relative mb-8">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Categories */}
              <div>
                <h3 className="font-display font-semibold mb-4">Categories</h3>
                <div className="space-y-1">
                  <Button
                    variant={activeCategory === "all" ? "secondary" : "ghost"}
                    className="w-full justify-between"
                    onClick={() => handleCategoryChange("all")}
                  >
                    <span>All Products</span>
                    <span className="text-muted-foreground">({products.length})</span>
                  </Button>
                  {categories.map((cat) => (
                    <Button
                      key={cat.id}
                      variant={activeCategory === cat.slug ? "secondary" : "ghost"}
                      className="w-full justify-between"
                      onClick={() => handleCategoryChange(cat.slug)}
                    >
                      <span>{cat.name}</span>
                      <span className="text-muted-foreground">({cat.count})</span>
                    </Button>
                  ))}
                </div>
              </div>
            </aside>

            {/* Product Grid */}
            <div className="flex-1">
              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredProducts.map((product, i) => (
                    <ProductCard key={product.id} product={product} index={i} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20">
                  <p className="text-muted-foreground text-lg">No products found</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Products;
