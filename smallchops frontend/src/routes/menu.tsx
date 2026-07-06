import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import {
  Flame,
  ShoppingBag,
  Search,
  Menu as MenuIcon,
  X,
  ArrowLeft,
  Star,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { getAllItems, getAllCategories, NAIRA, type Item } from "@/lib/menu-data";
import { useCart } from "@/lib/cart";
import { CartButton } from "@/components/CartDrawer";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — ChopHouse Naija" },
      {
        name: "description",
        content: "Explore the full list of fresh Nigerian small chops, platters, bites, and grills. Same-day hot delivery in Lagos.",
      },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const h = () => setTick(t => t + 1);
    window.addEventListener("chophouse:items-updated", h);
    return () => window.removeEventListener("chophouse:items-updated", h);
  }, []);

  const allItems = useMemo(() => getAllItems(), [tick]);
  const tabs = useMemo(() => ["All", ...getAllCategories()], [tick]);
  const [tab, setTab] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allItems.filter(i => {
      if (tab !== "All" && i.tag !== tab) return false;
      if (!q) return true;
      return (
        i.name.toLowerCase().includes(q) ||
        i.shortDesc.toLowerCase().includes(q) ||
        i.tag.toLowerCase().includes(q) ||
        (i.ingredients && i.ingredients.some(ing => ing.toLowerCase().includes(q)))
      );
    });
  }, [allItems, tab, query]);

  return (
    <div className="bg-background text-foreground min-h-screen flex flex-col overflow-x-clip">
      <Nav />

      {/* Main Content Area */}
      <main className="flex-grow pt-32 pb-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Breadcrumb & Header */}
          <div className="mb-10 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2 text-xs uppercase tracking-wider text-muted-foreground mb-3">
              <Link to="/" className="hover:text-foreground">Home</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-primary font-medium">Menu</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-semibold">
              Our Full <span className="italic text-gradient-ember">Chop Menu</span>
            </h1>
            <p className="mt-4 text-muted-foreground max-w-xl text-sm sm:text-base">
              Browse our freshly-prepared list. Custom items created via your dashboard will show up here instantly.
            </p>
          </div>

          {/* Search and Filters bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 bg-card/40 border border-border p-5 rounded-3xl backdrop-blur-md">
            {/* Search */}
            <div className="relative flex-grow max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search menu..."
                className="w-full rounded-full bg-surface-elevated/70 border border-border pl-11 pr-10 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 grid place-items-center w-7 h-7 rounded-full hover:bg-surface-elevated"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden max-w-full rounded-full border border-border bg-surface-elevated/60 p-1 w-full md:w-auto px-2">
              {tabs.map(t => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`relative shrink-0 px-4 py-2 text-xs sm:text-sm rounded-full transition ${
                    tab === t ? "text-primary-foreground font-medium" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab === t && (
                    <motion.span
                      layoutId="menu-tab-pill"
                      className="absolute inset-0 rounded-full bg-gradient-ember"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{t}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6 text-xs text-muted-foreground flex items-center justify-between">
            <div>
              {filtered.length} {filtered.length === 1 ? "item" : "items"} available
              {query && <> matching "<span className="text-foreground">{query}</span>"</>}
            </div>
            {tab !== "All" && (
              <button onClick={() => setTab("All")} className="text-primary hover:underline">
                Clear filter
              </button>
            )}
          </div>

          {/* Menu Items Grid */}
          {filtered.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-border p-16 text-center text-muted-foreground max-w-lg mx-auto">
              <Search className="w-10 h-10 mx-auto mb-4 opacity-50 text-primary" />
              <p className="font-semibold text-foreground text-lg">No dishes found</p>
              <p className="text-sm mt-2">We couldn't find anything matching your filters or search keywords. Try adjusting your query.</p>
            </div>
          ) : (
            <AnimatePresence mode="popLayout">
              <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((item, i) => (
                  <MenuCard key={item.id} item={item} i={i} />
                ))}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

/* ---------------- MENU CARD ---------------- */
function MenuCard({ item, i }: { item: Item; i: number }) {
  const { add, setOpen } = useCart();
  const hasImg = !!item.img;
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ delay: (i % 6) * 0.05, duration: 0.4 }}
      whileHover={{ y: -4 }}
      className="group relative rounded-2xl bg-card border border-border overflow-hidden shadow-card flex flex-col"
    >
      <Link to="/dish/$id" params={{ id: item.id }} className="block flex-grow">
        <div className="relative aspect-[4/3] overflow-hidden bg-surface-elevated">
          {hasImg ? (
            <motion.img
              src={item.img}
              alt={item.name}
              loading="lazy"
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.06 }}
              transition={{ duration: 0.4 }}
            />
          ) : (
            <div className="w-full h-full grid place-items-center text-muted-foreground bg-surface-elevated">
              <Flame className="w-8 h-8 opacity-20" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent" />

          <div className="absolute top-3 left-3 flex items-center gap-1.5 flex-wrap">
            <span className="rounded-full bg-background/80 backdrop-blur px-2.5 py-1 text-[10px] uppercase tracking-wider border border-border/60">
              {item.tag}
            </span>
            {item.hot && (
              <span className="rounded-full bg-accent/90 backdrop-blur px-2.5 py-1 text-[10px] uppercase tracking-wider text-accent-foreground inline-flex items-center gap-1">
                <Flame className="w-2.5 h-2.5" /> Hot
              </span>
            )}
            {item.isCustom && (
              <span className="rounded-full bg-primary/25 border border-primary/40 px-2.5 py-1 text-[10px] uppercase tracking-wider inline-flex items-center gap-1 backdrop-blur-sm font-semibold">
                <Sparkles className="w-2.5 h-2.5 text-primary" /> Custom
              </span>
            )}
          </div>

          <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-background/80 backdrop-blur px-2 py-1 border border-border/60">
            <Star className="w-3 h-3 fill-primary text-primary" />
            <span className="text-[10px] font-medium">5.0</span>
          </div>
        </div>

        <div className="px-4 pt-4 pb-1">
          <h3 className="text-base sm:text-lg font-display font-semibold group-hover:text-primary transition line-clamp-1">{item.name}</h3>
          <p className="mt-1.5 text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-2">{item.shortDesc}</p>
        </div>
      </Link>

      <div className="px-4 pt-3 pb-4 flex items-center justify-between mt-auto">
        <div>
          <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Price</div>
          <div className="text-base sm:text-lg font-display font-semibold text-gradient-ember">{NAIRA(item.price)}</div>
        </div>
        <button
          onClick={() => { add(item.id, 1); setOpen(true); }}
          className="inline-flex items-center gap-1.5 rounded-full bg-surface-elevated hover:bg-gradient-ember hover:text-primary-foreground transition px-3 py-2 text-xs sm:text-sm font-semibold shadow-sm"
        >
          Add <ShoppingBag className="w-3.5 h-3.5" />
        </button>
      </div>
    </motion.article>
  );
}

/* ---------------- NAV HEADER ---------------- */
function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-4 left-0 right-0 z-50 px-4"
    >
      <nav className="mx-auto max-w-6xl flex items-center justify-between gap-4 rounded-full border border-border bg-surface/70 backdrop-blur-xl pl-5 pr-2 py-2 shadow-card">
        <Link to="/" className="flex items-center gap-2 font-display font-bold text-lg">
          <span className="grid place-items-center w-8 h-8 rounded-full bg-gradient-ember">
            <Flame className="w-4 h-4 text-primary-foreground" />
          </span>
          <span>ChopHouse<span className="text-primary">.ng</span></span>
        </Link>

        <div className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground transition">Home</Link>
          <Link to="/menu" className="text-primary hover:text-primary/90 transition font-medium">Menu</Link>
          <Link to="/" hash="why" className="hover:text-foreground transition">Why us</Link>
          <Link to="/" hash="reviews" className="hover:text-foreground transition">Reviews</Link>
          <Link to="/" hash="contact" className="hover:text-foreground transition">Contact</Link>
        </div>

        <div className="flex items-center gap-2">
          <CartButton />
          <Link
            to="/admin"
            className="text-xs rounded-full border border-border px-3.5 py-2 hover:bg-surface-elevated text-muted-foreground hover:text-foreground transition"
          >
            Admin portal
          </Link>
        </div>
        
        <button
          onClick={() => setOpen(v => !v)}
          className="md:hidden grid place-items-center w-10 h-10 rounded-full bg-surface-elevated"
          aria-label="Toggle menu"
        >
          {open ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
        </button>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden mx-auto mt-2 max-w-6xl rounded-2xl border border-border bg-surface/90 backdrop-blur-xl p-4 flex flex-col gap-3 text-sm"
        >
          <Link to="/" onClick={() => setOpen(false)}>Home</Link>
          <Link to="/menu" onClick={() => setOpen(false)} className="text-primary font-medium">Menu</Link>
          <Link to="/" hash="why" onClick={() => setOpen(false)}>Why us</Link>
          <Link to="/" hash="reviews" onClick={() => setOpen(false)}>Reviews</Link>
          <Link to="/" hash="contact" onClick={() => setOpen(false)}>Contact</Link>
          <Link to="/admin" onClick={() => setOpen(false)} className="text-muted-foreground">Admin portal</Link>
        </motion.div>
      )}
    </motion.header>
  );
}

/* ---------------- FOOTER ---------------- */
function Footer() {
  return (
    <footer className="border-t border-border py-10 px-6 bg-card/20 mt-auto">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2 font-display font-bold text-foreground">
          <span className="grid place-items-center w-7 h-7 rounded-full bg-gradient-ember">
            <Flame className="w-3.5 h-3.5 text-primary-foreground" />
          </span>
          ChopHouse<span className="text-primary">.ng</span>
        </div>
        <p>© {new Date().getFullYear()} ChopHouse Naija. All rights reserved.</p>
        <div className="flex gap-5">
          <a href="#" className="hover:text-foreground">Instagram</a>
          <a href="#" className="hover:text-foreground">TikTok</a>
          <a href="#" className="hover:text-foreground">WhatsApp</a>
        </div>
      </div>
    </footer>
  );
}
