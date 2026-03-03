import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useGetAllCategories,
  useGetAllProducts,
  useGetProductsByCategory,
} from "@/hooks/useQueries";
import { Flame, ShoppingBag, Star, Truck, Users, Zap } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { Product } from "./backend.d";

/* ─── Image mapping ─────────────────────────────── */
const IMAGE_MAP: Record<string, string> = {
  earbuds: "/assets/generated/product-earbuds.dim_400x400.jpg",
  smartwatch: "/assets/generated/product-smartwatch.dim_400x400.jpg",
  cable: "/assets/generated/product-cable.dim_400x400.jpg",
  speaker: "/assets/generated/product-speaker.dim_400x400.jpg",
  phonecase: "/assets/generated/product-phonecase.dim_400x400.jpg",
  keyboard: "/assets/generated/product-keyboard.dim_400x400.jpg",
};

function getProductImage(image: string): string {
  return IMAGE_MAP[image.toLowerCase()] ?? IMAGE_MAP.earbuds;
}

/* ─── Navbar ─────────────────────────────────────── */
function Navbar() {
  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 border-b border-border backdrop-blur-md"
      style={{ background: "oklch(0.08 0 0 / 0.92)" }}
    >
      <a href="#root" className="flex items-center gap-2" data-ocid="nav.link">
        <img
          src="/assets/generated/budgetfire-logo-transparent.dim_400x100.png"
          alt="BudgetFire"
          className="h-10 w-auto object-contain"
          onError={(e) => {
            const target = e.currentTarget as HTMLImageElement;
            target.style.display = "none";
            const next = target.nextElementSibling as HTMLElement | null;
            if (next) next.style.display = "block";
          }}
        />
        <span
          className="font-display text-2xl font-bold text-gold hidden"
          style={{ display: "none" }}
        >
          Budget<span className="text-foreground">Fire</span> 🔥
        </span>
      </a>

      <nav className="hidden md:flex items-center gap-8">
        <a
          href="#root"
          className="text-sm font-medium text-muted-foreground hover:text-gold transition-colors"
          data-ocid="nav.link"
        >
          Home
        </a>
        <a
          href="#deals"
          className="text-sm font-medium text-muted-foreground hover:text-gold transition-colors"
          data-ocid="nav.link"
        >
          Deals
        </a>
        <a
          href="#categories"
          className="text-sm font-medium text-muted-foreground hover:text-gold transition-colors"
          data-ocid="nav.link"
        >
          Categories
        </a>
      </nav>

      <div className="flex items-center gap-3">
        <Badge
          className="hidden sm:flex items-center gap-1 px-3 py-1 text-xs font-semibold border"
          style={{
            background: "oklch(0.72 0.12 75 / 0.12)",
            borderColor: "oklch(0.72 0.12 75 / 0.4)",
            color: "oklch(0.78 0.14 85)",
          }}
        >
          <Flame className="w-3 h-3" />
          Under ₹999
        </Badge>
        <Button
          size="sm"
          className="hidden md:flex items-center gap-1 text-xs font-semibold"
          style={{
            background: "oklch(0.72 0.12 75)",
            color: "oklch(0.06 0 0)",
          }}
          onClick={() => {
            document
              .getElementById("deals")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          <ShoppingBag className="w-3 h-3" />
          Shop Now
        </Button>
      </div>
    </header>
  );
}

/* ─── Hero Section ───────────────────────────────── */
function HeroSection() {
  return (
    <section
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
      style={{ paddingTop: "80px" }}
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/assets/generated/hero-bg.dim_1400x700.jpg')",
        }}
      />
      {/* Dark Scrim */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.06 0 0 / 0.88) 0%, oklch(0.08 0 0 / 0.82) 50%, oklch(0.08 0 0 / 0.95) 100%)",
        }}
      />
      {/* Decorative gold line */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5"
        style={{
          background:
            "linear-gradient(90deg, transparent, oklch(0.72 0.12 75), transparent)",
        }}
      />

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Eyebrow badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase"
          style={{
            background: "oklch(0.72 0.12 75 / 0.1)",
            border: "1px solid oklch(0.72 0.12 75 / 0.3)",
            color: "oklch(0.78 0.14 85)",
          }}
        >
          <Flame className="w-3 h-3" />
          The Deals Formula
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6"
        >
          <span className="block text-foreground">Premium Vibes.</span>
          <span className="block gold-text-gradient">₹999 Prices.</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto font-body"
        >
          The formula for{" "}
          <em className="not-italic" style={{ color: "oklch(0.78 0.14 85)" }}>
            cheap-but-fire
          </em>{" "}
          finds.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            size="lg"
            className="w-full sm:w-auto px-8 py-6 text-base font-bold rounded-sm hover:scale-105 transition-all duration-200"
            style={{
              background: "oklch(0.72 0.12 75)",
              color: "oklch(0.06 0 0)",
              boxShadow: "0 0 20px oklch(0.72 0.12 75 / 0.4)",
            }}
            onClick={() =>
              document
                .getElementById("deals")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            data-ocid="hero.primary_button"
          >
            🔥 Explore Deals
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="w-full sm:w-auto px-8 py-6 text-base font-bold rounded-sm hover:scale-105 transition-all duration-200"
            style={{
              borderColor: "oklch(0.72 0.12 75 / 0.6)",
              color: "oklch(0.78 0.14 85)",
              background: "transparent",
            }}
            onClick={() =>
              document
                .getElementById("categories")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            data-ocid="hero.secondary_button"
          >
            🧪 View Today's Formula
          </Button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
        >
          <div className="w-5 h-8 rounded-full border border-border flex items-start justify-center pt-1">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
              className="w-1 h-1.5 rounded-full"
              style={{ background: "oklch(0.72 0.12 75)" }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Trust Bar ──────────────────────────────────── */
function TrustBar() {
  const stats = [
    { icon: Users, label: "10,000+ Happy Customers" },
    { icon: Zap, label: "All Under ₹999" },
    { icon: Truck, label: "Free Delivery Above ₹499" },
  ];

  return (
    <section
      className="py-6 border-y border-border"
      style={{ background: "oklch(0.10 0 0)" }}
    >
      <div className="container max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="flex items-center justify-center gap-3 px-4 py-3 rounded-sm shine-border"
              style={{ background: "oklch(0.12 0 0)" }}
            >
              <stat.icon
                className="w-4 h-4 flex-shrink-0"
                style={{ color: "oklch(0.72 0.12 75)" }}
              />
              <span className="text-sm font-semibold text-foreground whitespace-nowrap">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Product Card Skeleton ──────────────────────── */
function ProductCardSkeleton({ index }: { index: number }) {
  return (
    <div
      className="rounded-sm overflow-hidden shine-border"
      style={{ background: "oklch(0.12 0 0)" }}
      data-ocid={`products.item.${index}`}
    >
      <Skeleton
        className="w-full aspect-square"
        style={{ background: "oklch(0.16 0 0)" }}
      />
      <div className="p-4 space-y-3">
        <Skeleton
          className="h-5 w-3/4"
          style={{ background: "oklch(0.16 0 0)" }}
        />
        <Skeleton
          className="h-7 w-1/3"
          style={{ background: "oklch(0.16 0 0)" }}
        />
        <Skeleton
          className="h-4 w-full"
          style={{ background: "oklch(0.16 0 0)" }}
        />
        <Skeleton
          className="h-10 w-full"
          style={{ background: "oklch(0.16 0 0)" }}
        />
      </div>
    </div>
  );
}

/* ─── Product Card ───────────────────────────────── */
function ProductCard({ product, index }: { product: Product; index: number }) {
  const [grabbed, setGrabbed] = useState(false);

  function handleGrab() {
    setGrabbed(true);
    setTimeout(() => setGrabbed(false), 2000);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: (index % 6) * 0.07 }}
      className="card-hover rounded-sm overflow-hidden shine-border flex flex-col"
      style={{ background: "oklch(0.12 0 0)" }}
      data-ocid={`products.item.${index}`}
    >
      {/* Product Image */}
      <div className="relative overflow-hidden aspect-square">
        <img
          src={getProductImage(product.image)}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          loading="lazy"
        />
        {/* Price badge overlay */}
        <div
          className="absolute top-3 right-3 px-2.5 py-1 rounded-sm text-xs font-bold"
          style={{
            background: "oklch(0.72 0.12 75)",
            color: "oklch(0.06 0 0)",
          }}
        >
          ₹{product.price.toString()}
        </div>
        {/* Category badge */}
        <div
          className="absolute top-3 left-3 px-2 py-0.5 rounded-sm text-xs font-medium capitalize"
          style={{
            background: "oklch(0.08 0 0 / 0.85)",
            color: "oklch(0.72 0.12 75)",
            border: "1px solid oklch(0.72 0.12 75 / 0.3)",
          }}
        >
          {product.category}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <h3 className="font-bold text-foreground text-sm sm:text-base leading-snug line-clamp-2">
          {product.name}
        </h3>

        <div
          className="font-display font-bold text-2xl"
          style={{ color: "oklch(0.72 0.12 75)" }}
        >
          ₹{product.price.toString()}
        </div>

        <p className="text-xs text-muted-foreground line-clamp-1 flex-1">
          {product.hook}
        </p>

        <Button
          className="w-full mt-2 font-bold text-sm py-5 rounded-sm transition-all duration-200 flex items-center justify-center gap-2"
          style={
            grabbed
              ? {
                  background: "oklch(0.55 0.18 142)",
                  color: "white",
                }
              : {
                  background: "oklch(0.72 0.12 75)",
                  color: "oklch(0.06 0 0)",
                }
          }
          onClick={handleGrab}
          data-ocid={`products.grab_deal.button.${index}`}
        >
          {grabbed ? (
            <>
              <Star className="w-4 h-4" />
              Deal Grabbed!
            </>
          ) : (
            <>
              <Flame className="w-4 h-4" />
              Grab Deal
            </>
          )}
        </Button>
      </div>
    </motion.div>
  );
}

/* ─── Product Grid ───────────────────────────────── */
function ProductGrid() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const allProducts = useGetAllProducts();
  const categoryProducts = useGetProductsByCategory(activeCategory);
  const categories = useGetAllCategories();

  const isLoading = activeCategory
    ? categoryProducts.isLoading
    : allProducts.isLoading;
  const products = activeCategory
    ? (categoryProducts.data ?? [])
    : (allProducts.data ?? []);

  return (
    <section id="deals" className="py-16 px-6">
      <div className="container max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <div
            className="inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-sm text-xs font-semibold tracking-widest uppercase"
            style={{
              background: "oklch(0.72 0.12 75 / 0.1)",
              border: "1px solid oklch(0.72 0.12 75 / 0.25)",
              color: "oklch(0.78 0.14 85)",
            }}
          >
            <Flame className="w-3 h-3" />
            Hot Deals
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
            Today's <span className="gold-text-gradient">Fire Finds</span>
          </h2>
          <p className="mt-3 text-muted-foreground text-sm sm:text-base max-w-xl mx-auto">
            Hand-picked products under ₹999. Updated daily.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div
          id="categories"
          className="flex flex-wrap items-center justify-center gap-2 mb-10"
        >
          <button
            type="button"
            className="px-4 py-2 rounded-sm text-sm font-semibold transition-all duration-200"
            style={
              activeCategory === null
                ? {
                    background: "oklch(0.72 0.12 75)",
                    color: "oklch(0.06 0 0)",
                  }
                : {
                    background: "oklch(0.15 0 0)",
                    color: "oklch(0.55 0.02 75)",
                    border: "1px solid oklch(0.25 0.03 75)",
                  }
            }
            onClick={() => setActiveCategory(null)}
            data-ocid="filter.tab"
          >
            All
          </button>

          <AnimatePresence>
            {categories.data?.map((cat) => (
              <motion.button
                key={cat}
                type="button"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
                className="px-4 py-2 rounded-sm text-sm font-semibold capitalize transition-all duration-200"
                style={
                  activeCategory === cat
                    ? {
                        background: "oklch(0.72 0.12 75)",
                        color: "oklch(0.06 0 0)",
                      }
                    : {
                        background: "oklch(0.15 0 0)",
                        color: "oklch(0.55 0.02 75)",
                        border: "1px solid oklch(0.25 0.03 75)",
                      }
                }
                onClick={() => setActiveCategory(cat)}
                data-ocid="filter.tab"
              >
                {cat}
              </motion.button>
            ))}
          </AnimatePresence>
        </div>

        {/* Grid */}
        {isLoading ? (
          <div
            className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6"
            data-ocid="products.loading_state"
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <ProductCardSkeleton key={`skeleton-${n}`} index={n} />
            ))}
          </div>
        ) : products.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-24"
            data-ocid="products.empty_state"
          >
            <div
              className="inline-flex flex-col items-center gap-4 p-10 rounded-sm shine-border"
              style={{ background: "oklch(0.12 0 0)" }}
            >
              <Flame
                className="w-12 h-12"
                style={{ color: "oklch(0.72 0.12 75)" }}
              />
              <h3 className="font-display text-xl font-bold text-foreground">
                No deals found
              </h3>
              <p className="text-muted-foreground text-sm max-w-xs">
                This category is empty right now. Check back soon for fire
                finds!
              </p>
              <Button
                onClick={() => setActiveCategory(null)}
                style={{
                  background: "oklch(0.72 0.12 75)",
                  color: "oklch(0.06 0 0)",
                }}
                className="font-bold"
              >
                View All Deals
              </Button>
            </div>
          </motion.div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            <AnimatePresence mode="popLayout">
              {products.map((product, idx) => (
                <ProductCard
                  key={product.id.toString()}
                  product={product}
                  index={idx + 1}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}

/* ─── Footer ─────────────────────────────────────── */
function Footer() {
  const year = new Date().getFullYear();
  const utmLink = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "",
  )}`;

  return (
    <footer
      className="border-t border-border py-12 px-6"
      style={{ background: "oklch(0.08 0 0)" }}
    >
      <div className="container max-w-4xl mx-auto text-center">
        {/* Brand */}
        <div className="font-display text-2xl font-bold mb-2">
          <span style={{ color: "oklch(0.72 0.12 75)" }}>Budget</span>
          <span className="text-foreground">Fire</span>
          <span className="ml-1">🔥</span>
        </div>
        <p className="text-muted-foreground text-sm mb-6">
          Premium design. Budget prices. Always.
        </p>

        {/* Divider */}
        <div
          className="w-24 h-px mx-auto mb-6"
          style={{
            background:
              "linear-gradient(90deg, transparent, oklch(0.72 0.12 75 / 0.5), transparent)",
          }}
        />

        <p className="text-xs text-muted-foreground">
          © {year}. Built with ❤️ using{" "}
          <a
            href={utmLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gold transition-colors"
            style={{ color: "oklch(0.72 0.12 75)" }}
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </footer>
  );
}

/* ─── App Root ───────────────────────────────────── */
export default function App() {
  return (
    <div className="min-h-screen" style={{ background: "oklch(0.08 0 0)" }}>
      <Navbar />
      <main>
        <HeroSection />
        <TrustBar />
        <ProductGrid />
      </main>
      <Footer />
    </div>
  );
}
