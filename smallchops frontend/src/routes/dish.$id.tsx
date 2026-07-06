import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowLeft, ChevronRight, Clock, Flame, Minus, Plus, ShoppingBag, Star, Users } from "lucide-react";
import { getItem, getAllItems, NAIRA } from "@/lib/menu-data";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/dish/$id")({
  head: ({ params }) => {
    const item = getItem(params.id);
    if (!item) return { meta: [{ title: "Dish not found" }] };
    return {
      meta: [
        { title: `${item.name} — ChopHouse Naija` },
        { name: "description", content: item.shortDesc },
        { property: "og:title", content: `${item.name} — ChopHouse Naija` },
        { property: "og:description", content: item.shortDesc },
        { property: "og:image", content: item.img },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: item.img },
      ],
    };
  },
  loader: ({ params }) => {
    const item = getItem(params.id);
    if (!item) throw notFound();
    return item;
  },
  notFoundComponent: () => (
    <div className="min-h-screen grid place-items-center px-4 pt-28">
      <div className="text-center">
        <h1 className="font-display text-3xl sm:text-4xl">Dish not found</h1>
        <Link to="/menu" className="mt-6 inline-flex items-center gap-2 text-primary">
          <ArrowLeft className="w-4 h-4" /> Back to menu
        </Link>
      </div>
    </div>
  ),
  errorComponent: ({ reset }) => (
    <div className="min-h-screen grid place-items-center px-4 pt-28">
      <div className="text-center">
        <h1 className="font-display text-2xl sm:text-3xl">Something went wrong</h1>
        <button onClick={reset} className="mt-6 rounded-full bg-gradient-ember px-6 py-3 text-primary-foreground font-semibold">
          Try again
        </button>
      </div>
    </div>
  ),
  component: DishPage,
});

function DishPage() {
  const item = Route.useLoaderData() as NonNullable<ReturnType<typeof getItem>>;
  const { add, setOpen } = useCart();
  const [qty, setQty] = useState(1);

  // Safely derive gallery — always at least the main image
  const gallery = (item.gallery ?? []).filter(Boolean);
  const displayGallery = gallery.length > 0 ? gallery : item.img ? [item.img] : [];
  const [active, setActive] = useState(0);

  const safeIngredients = item.ingredients ?? [];
  const related = getAllItems().filter(i => i.id !== item.id && !!i.img).slice(0, 3);

  return (
    <div className="min-h-screen pt-24 sm:pt-28 pb-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-6 flex-wrap">
          <Link to="/" className="hover:text-foreground transition">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to="/menu" className="hover:text-foreground transition">Menu</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-foreground truncate max-w-[180px]">{item.name}</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Gallery */}
          <div>
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="relative aspect-square rounded-2xl sm:rounded-3xl overflow-hidden border border-border shadow-card"
            >
              {displayGallery[active] ? (
                <img
                  src={displayGallery[active]}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full grid place-items-center bg-surface-elevated">
                  <Flame className="w-16 h-16 text-primary/20" />
                </div>
              )}
              <div className="absolute top-4 left-4 flex gap-2 flex-wrap">
                <span className="rounded-full bg-background/70 backdrop-blur px-3 py-1 text-[10px] uppercase tracking-wider border border-border">
                  {item.tag}
                </span>
                {item.hot && (
                  <span className="rounded-full bg-accent text-accent-foreground px-3 py-1 text-[10px] uppercase tracking-wider inline-flex items-center gap-1">
                    <Flame className="w-3 h-3" /> Hot
                  </span>
                )}
              </div>
            </motion.div>

            {/* Thumbnails */}
            {displayGallery.length > 1 && (
              <div className="mt-3 grid grid-cols-4 gap-2 sm:gap-3">
                {displayGallery.map((src, i) => (
                  <motion.button
                    key={src + i}
                    onClick={() => setActive(i)}
                    whileHover={{ y: -2 }}
                    className={`aspect-square rounded-xl overflow-hidden border-2 transition ${
                      active === i ? "border-primary" : "border-border opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img src={src} alt={`${item.name} ${i + 1}`} className="w-full h-full object-cover" loading="lazy" />
                  </motion.button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Stars */}
            <div className="flex items-center gap-1 mb-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-primary text-primary" />
              ))}
              <span className="ml-2 text-xs text-muted-foreground">5.0 · 200+ orders</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight">
              {item.name}
            </h1>
            <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
              {item.longDesc || item.shortDesc}
            </p>

            <div className="mt-6 flex items-baseline gap-3">
              <span className="font-display text-3xl sm:text-4xl font-semibold text-gradient-ember">{NAIRA(item.price)}</span>
              <span className="text-sm text-muted-foreground">{item.unit}</span>
            </div>

            {/* Info cards */}
            {(item.serves || item.prepTime) && (
              <div className="mt-6 grid grid-cols-2 gap-3">
                {item.serves && (
                  <div className="rounded-xl sm:rounded-2xl border border-border bg-card p-4">
                    <Users className="w-4 h-4 text-primary" />
                    <div className="mt-2 text-xs uppercase tracking-wider text-muted-foreground">Serves</div>
                    <div className="font-display text-sm sm:text-base mt-0.5">{item.serves}</div>
                  </div>
                )}
                {item.prepTime && (
                  <div className="rounded-xl sm:rounded-2xl border border-border bg-card p-4">
                    <Clock className="w-4 h-4 text-primary" />
                    <div className="mt-2 text-xs uppercase tracking-wider text-muted-foreground">Prep time</div>
                    <div className="font-display text-sm sm:text-base mt-0.5">{item.prepTime}</div>
                  </div>
                )}
              </div>
            )}

            {/* Ingredients */}
            {safeIngredients.length > 0 && (
              <div className="mt-6">
                <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-3">What's inside</div>
                <div className="flex flex-wrap gap-2">
                  {safeIngredients.map(ing => (
                    <span key={ing} className="rounded-full border border-border bg-surface-elevated px-3 py-1.5 text-xs sm:text-sm">
                      {ing}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Add to cart */}
            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <div className="inline-flex items-center gap-3 rounded-full border border-border bg-card p-1.5">
                <button
                  onClick={() => setQty(q => Math.max(1, q - 1))}
                  className="w-9 h-9 grid place-items-center rounded-full hover:bg-surface-elevated transition"
                  aria-label="Decrease"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-semibold w-6 text-center tabular-nums">{qty}</span>
                <button
                  onClick={() => setQty(q => q + 1)}
                  className="w-9 h-9 grid place-items-center rounded-full hover:bg-surface-elevated transition"
                  aria-label="Increase"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <button
                onClick={() => { add(item.id, qty); setOpen(true); }}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-full bg-gradient-ember text-primary-foreground font-semibold px-6 sm:px-8 py-3.5 shadow-ember hover:scale-[1.02] transition text-sm sm:text-base"
              >
                Add to cart · {NAIRA(item.price * qty)} <ShoppingBag className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Related items */}
        {related.length > 0 && (
          <div className="mt-16 sm:mt-24">
            <div className="flex items-end justify-between mb-6 sm:mb-8">
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold">
                You may also <span className="italic text-gradient-ember">love</span>
              </h2>
              <Link to="/menu" className="text-sm text-primary inline-flex items-center gap-1 shrink-0">
                All menu <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {related.map((r, i) => (
                <motion.div
                  key={r.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Link
                    to="/dish/$id"
                    params={{ id: r.id }}
                    className="group block rounded-2xl border border-border bg-card overflow-hidden shadow-card hover:-translate-y-1 transition-transform duration-300"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-surface-elevated">
                      {r.img ? (
                        <img
                          src={r.img}
                          alt={r.name}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        />
                      ) : (
                        <div className="w-full h-full grid place-items-center">
                          <Flame className="w-8 h-8 text-primary/20" />
                        </div>
                      )}
                    </div>
                    <div className="p-4 flex items-center justify-between">
                      <div className="min-w-0 pr-2">
                        <div className="font-display text-base sm:text-lg truncate">{r.name}</div>
                        <div className="text-xs text-muted-foreground">{r.unit}</div>
                      </div>
                      <span className="font-display font-semibold text-gradient-ember shrink-0 text-sm sm:text-base">{NAIRA(r.price)}</span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
