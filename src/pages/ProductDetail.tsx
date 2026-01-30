import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Phone, Mail, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { getProductById, getProductsByCategory, getCategoryBySlug } from "@/data/products";

const ProductDetail = () => {
  const { id } = useParams();
  const product = getProductById(id || "");

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Product Not Found</h1>
          <Link to="/products">
            <Button>Back to Products</Button>
          </Link>
        </div>
      </div>
    );
  }

  const category = getCategoryBySlug(product.category);
  const relatedProducts = getProductsByCategory(product.category)
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-28 pb-20">
        <div className="container-custom">
          {/* Breadcrumb */}
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Products
          </Link>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Image */}
            <div className="aspect-square rounded-2xl overflow-hidden bg-card">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Details */}
            <div>
              {category && (
                <Link
                  to={`/products?category=${category.slug}`}
                  className="text-primary text-sm font-medium uppercase tracking-wider hover:underline"
                >
                  {category.name}
                </Link>
              )}

              <h1 className="font-display text-3xl md:text-4xl font-bold mt-2 mb-4">
                {product.name}
              </h1>

              <p className="text-muted-foreground text-lg mb-6">
                {product.description}
              </p>

              {/* Price */}
              <div className="flex items-baseline gap-2 mb-8">
                <span className="text-4xl font-bold text-primary">${product.price}</span>
                <span className="text-lg text-muted-foreground">{product.priceUnit}</span>
              </div>

              {/* Specs */}
              {product.specs && product.specs.length > 0 && (
                <div className="mb-8">
                  <h3 className="font-display font-semibold mb-4">Specifications</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {product.specs.map((spec, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-primary flex-shrink-0" />
                        <span className="text-muted-foreground">{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* CTA */}
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Contact us to rent this equipment:
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a href="tel:+37433107107" className="flex-1">
                    <Button className="w-full gap-2" size="lg">
                      <Phone className="h-4 w-4" />
                      +374 33 107 107
                    </Button>
                  </a>
                  <a href="mailto:info@h2kproduction.com" className="flex-1">
                    <Button variant="outline" className="w-full gap-2" size="lg">
                      <Mail className="h-4 w-4" />
                      Email Us
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <section className="mt-20">
              <h2 className="font-display text-2xl font-bold mb-8">Related Products</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProductDetail;
