import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Flame,
  ShoppingBag,
  Phone,
  MapPin,
  Clock,
  Truck,
  Sparkles,
  ChevronRight,
  Star,
  Search,
  Menu as MenuIcon,
  X,
} from "lucide-react";

import hero from "@/assets/hero-smallchops.jpg";
import imgMega from "@/assets/menu-mega.jpg";
import imgEvent from "@/assets/about-kitchen.jpg";
import { getAllItems, getAllCategories, NAIRA, WHATSAPP_NUMBER, type Item } from "@/lib/menu-data";
import { useCart } from "@/lib/cart";
import { CartButton } from "@/components/CartDrawer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ChopHouse Naija — Lagos' Favourite Small Chops & Party Platters" },
      {
        name: "description",
        content:
          "Premium Nigerian small chops, samosa, spring rolls, puff puff, peppered gizzard and chicken sausage. Freshly fried party platters delivered hot across Lagos.",
      },
      { property: "og:title", content: "ChopHouse Naija — Small Chops Delivered" },
      {
        property: "og:description",
        content:
          "Party platters, office packs and couples boxes. Freshly fried small chops delivered hot across Lagos.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: hero },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: hero },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="bg-background text-foreground overflow-x-clip">
      <Nav />
      <Hero />
      <Marquee />
      <MenuSection />
      <Why />
      <Stats />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}

/* ---------------- NAV ---------------- */
function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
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
          <Link to="/menu" className="hover:text-foreground transition">Menu</Link>
          <a href="#why" className="hover:text-foreground transition">Why us</a>
          <a href="#reviews" className="hover:text-foreground transition">Reviews</a>
          <a href="#contact" className="hover:text-foreground transition">Contact</a>
        </div>

        <div className="flex items-center gap-2">
          <CartButton />
          <Link
            to="/menu"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-ember text-primary-foreground font-semibold text-sm px-5 py-2.5 hover:opacity-95 transition shadow-ember"
          >
            Order Now <ChevronRight className="w-4 h-4" />
          </Link>
          <button
            onClick={() => setOpen(v => !v)}
            className="md:hidden grid place-items-center w-10 h-10 rounded-full bg-surface-elevated"
            aria-label="Toggle menu"
          >
            {open ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden mx-auto mt-2 max-w-6xl rounded-2xl border border-border bg-surface/90 backdrop-blur-xl p-4 flex flex-col gap-3 text-sm"
        >
          <Link to="/menu" onClick={() => setOpen(false)}>Menu</Link>
          <a href="#why" onClick={() => setOpen(false)}>Why us</a>
          <a href="#reviews" onClick={() => setOpen(false)}>Reviews</a>
          <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
          <Link
            to="/menu"
            onClick={() => setOpen(false)}
            className="mt-1 inline-flex justify-center rounded-full bg-gradient-ember text-primary-foreground font-semibold px-5 py-2.5"
          >
            Order Now
          </Link>
        </motion.div>
      )}
    </motion.header>
  );
}

/* ---------------- HERO ---------------- */
function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section ref={ref} className="relative min-h-[100svh] w-full overflow-hidden">
      <motion.img
        src={hero}
        alt="Assorted Nigerian small chops platter"
        width={1600}
        height={1100}
        style={{ y, scale }}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_oklch(0.13_0.018_50/0.7)_80%)]" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-40 pb-24 md:pt-52 md:pb-32 text-center flex flex-col items-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-display font-semibold leading-[1.05] max-w-4xl"
        >
          Lagos' favourite{" "}
          <span className="italic text-gradient-ember">small chops</span>
          {" & "}
          party platters.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-7 text-base md:text-lg text-muted-foreground max-w-xl"
        >
          Puff puff, samosa, spring rolls, peppered gizzard and chicken sausage
          fried fresh, packed hot, delivered to your door.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-ember text-primary-foreground font-semibold px-7 py-3.5 shadow-ember hover:scale-[1.03] transition-transform"
          >
            Order Now <ChevronRight className="w-4 h-4" />
          </Link>
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/50 backdrop-blur px-7 py-3.5 font-semibold hover:bg-surface transition"
          >
            Explore Menu
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-14 flex flex-wrap items-center justify-center gap-3 text-[10px] sm:text-xs uppercase tracking-[0.2em] font-semibold text-muted-foreground"
        >
          <div className="flex items-center gap-2 rounded-full border border-border bg-surface/50 px-4 py-2 shadow-sm backdrop-blur-sm">
            <Truck className="w-3.5 h-3.5 text-primary" />
            <span>Same-day delivery</span>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-border bg-surface/50 px-4 py-2 shadow-sm backdrop-blur-sm">
            <MapPin className="w-3.5 h-3.5 text-primary" />
            <span>Pickup available</span>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-border bg-surface/50 px-4 py-2 shadow-sm backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span>Bulk & events</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- MARQUEE ---------------- */
function Marquee() {
  const words = ["Puff Puff", "Samosa", "Spring Rolls", "Gizzard", "Chicken Sausage", "Asun", "Party Platter"];
  const row = [...words, ...words, ...words];
  return (
    <div className="border-y border-border bg-surface/40 py-5 overflow-hidden">
      <motion.div
        className="flex gap-12 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 28, ease: "linear", repeat: Infinity }}
      >
        {row.map((w, i) => (
          <span key={i} className="font-display text-2xl md:text-3xl text-muted-foreground/80 italic">
            {w} <span className="text-primary mx-4">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/* ---------------- MENU ---------------- */
function MenuSection() {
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
        i.ingredients.some(ing => ing.toLowerCase().includes(q))
      );
    });
  }, [allItems, tab, query]);

  return (
    <section id="menu" className="relative py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col items-center text-center mb-12"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-primary mb-4">Our Menu</span>
          <h2 className="text-4xl md:text-6xl font-display font-semibold max-w-3xl">
            The chop list <span className="italic text-gradient-ember">— freshly fried, daily.</span>
          </h2>
          <p className="mt-5 text-muted-foreground max-w-xl">
            From solo packs to massive event platters — pick your size, we handle the rest.
          </p>

          <div className="mt-9 w-full max-w-md relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search by name or ingredient…"
              className="w-full rounded-full bg-surface/70 border border-border pl-11 pr-10 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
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

          <div className="mt-5 flex items-center md:justify-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden max-w-full rounded-full border border-border bg-surface/60 p-1.5 w-full md:w-auto px-4 md:px-1.5">
            {tabs.map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`relative shrink-0 px-5 py-2 text-sm rounded-full transition ${tab === t ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
              >
                {tab === t && (
                  <motion.span
                    layoutId="tab-pill"
                    className="absolute inset-0 rounded-full bg-gradient-ember"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{t}</span>
              </button>
            ))}
          </div>

          <div className="mt-4 text-xs text-muted-foreground">
            {filtered.length} {filtered.length === 1 ? "item" : "items"}
            {query && <> matching "<span className="text-foreground">{query}</span>"</>}
          </div>
        </motion.div>

        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-border p-12 text-center text-muted-foreground max-w-lg mx-auto">
            <Search className="w-8 h-8 mx-auto mb-3 opacity-60" />
            No dishes match your search. Try a different keyword.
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
    </section>
  );
}

function MenuCard({ item, i }: { item: Item; i: number }) {
  const { add, setOpen } = useCart();
  const hasImg = !!item.img;
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: (i % 6) * 0.06, duration: 0.5 }}
      whileHover={{ y: -4 }}
      className="group relative rounded-2xl bg-card border border-border overflow-hidden shadow-card flex flex-col"
    >
      <Link to="/dish/$id" params={{ id: item.id }} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-surface-elevated">
          {hasImg ? (
            <motion.img
              src={item.img}
              alt={item.name}
              loading="lazy"
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.06 }}
              transition={{ duration: 0.5 }}
            />
          ) : (
            <div className="w-full h-full grid place-items-center">
              <Flame className="w-10 h-10 text-primary/30" />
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
          <div className="text-[10px] text-muted-foreground uppercase tracking-wider">From</div>
          <div className="text-base sm:text-lg font-display font-semibold text-gradient-ember">{NAIRA(item.price)}</div>
        </div>
        <button
          onClick={() => { add(item.id, 1); setOpen(true); }}
          className="inline-flex items-center gap-1.5 rounded-full bg-surface-elevated hover:bg-gradient-ember hover:text-primary-foreground transition px-3 py-2 text-xs sm:text-sm font-semibold"
        >
          Add <ShoppingBag className="w-3.5 h-3.5" />
        </button>
      </div>
    </motion.article>
  );
}

/* ---------------- WHY ---------------- */
function Why() {
  const points = [
    { icon: Flame, title: "Fried Fresh, Always", desc: "We fry the moment your order locks in — never sitting under heat lamps." },
    { icon: Sparkles, title: "Signature Pepper Mix", desc: "Our scotch-bonnet & suya rub gives every bite that unmistakable Naija kick." },
    { icon: Truck, title: "Hot Lagos Delivery", desc: "Insulated packaging keeps your chops crispy from our kitchen to your gate." },
  ];

  return (
    <section id="why" className="relative py-24 md:py-32 px-6 bg-surface/40 border-y border-border">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative aspect-[5/4] rounded-3xl overflow-hidden border border-border shadow-card"
        >
          <img src={imgEvent} alt="Event small chops display" loading="lazy" className="w-full h-full object-cover" />
          <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-background/70 backdrop-blur-xl border border-border p-5">
            <div className="text-xs uppercase tracking-[0.25em] text-primary mb-2">Featured</div>
            <div className="font-display text-xl">Wedding & Event Stands</div>
            <p className="text-sm text-muted-foreground mt-1">Tiered, themed and styled to match your colours.</p>
          </div>
        </motion.div>

        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-xs uppercase tracking-[0.3em] text-primary mb-4 block">Why Lagos chooses us</span>
            <h2 className="text-4xl md:text-5xl font-display font-semibold leading-tight">
              Real ingredients. <span className="italic text-gradient-ember">Real heat.</span> Real Lagos flavour.
            </h2>
          </motion.div>

          <div className="mt-10 space-y-5">
            {points.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-5 rounded-2xl border border-border bg-card p-5 hover:border-primary/50 transition"
              >
                <div className="shrink-0 grid place-items-center w-12 h-12 rounded-xl bg-gradient-ember text-primary-foreground">
                  <p.icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display text-lg font-semibold">{p.title}</div>
                  <p className="text-sm text-muted-foreground mt-1">{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- STATS ---------------- */
function Stats() {
  const stats = [
    { v: "12k+", l: "Platters served" },
    { v: "3k+", l: "Happy customers" },
    { v: "45m", l: "Avg delivery" },
    { v: "5.0", l: "Customer rating" },
  ];
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <motion.div
            key={s.l}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="text-center rounded-3xl border border-border bg-card p-8"
          >
            <div className="text-4xl md:text-5xl font-display font-semibold text-gradient-ember">{s.v}</div>
            <div className="mt-2 text-xs uppercase tracking-[0.25em] text-muted-foreground">{s.l}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- TESTIMONIALS ---------------- */
function Testimonials() {
  const reviews = [
    { q: "Their puff puff is unreal. Soft like cloud, sweet small small. I order weekly!", n: "Amaka O.", r: "Lekki" },
    { q: "Booked the Mega Platter for my sister's intro — guests were impressed. Pepper sauce na fire 🔥", n: "Tunde A.", r: "Surulere" },
    { q: "Best samosa in Lagos, period. The filling is generous and it's always crispy on delivery.", n: "Chioma N.", r: "Ikeja" },
    { q: "Office lunch pack is now a weekly thing. The team fights over the gizzard.", n: "Bola K.", r: "Victoria Island" },
  ];

  return (
    <section id="reviews" className="py-24 md:py-32 px-6 bg-surface/40 border-y border-border">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-primary mb-4 block">Loved in Lagos</span>
          <h2 className="text-4xl md:text-6xl font-display font-semibold">
            What our <span className="italic text-gradient-ember">chop fam</span> say.
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {reviews.map((r, i) => (
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-3xl border border-border bg-card p-8 shadow-card"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="font-display text-xl md:text-2xl leading-snug">&ldquo;{r.q}&rdquo;</p>
              <footer className="mt-6 text-sm text-muted-foreground">
                <span className="text-foreground font-semibold">{r.n}</span> · {r.r}
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- CTA ---------------- */
function CTA() {
  return (
    <section id="contact" className="py-24 md:py-32 px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative max-w-6xl mx-auto overflow-hidden rounded-[2.5rem] border border-border"
      >
        <img src={imgMega} alt="" className="absolute inset-0 w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/85 to-background/70" />

        <div className="relative px-8 md:px-16 py-20 md:py-28 text-center flex flex-col items-center">
          <h2 className="text-4xl md:text-7xl font-display font-semibold max-w-3xl leading-[1.05]">
            Hungry? <span className="italic text-gradient-ember">Place your order.</span>
          </h2>
          <p className="mt-5 text-muted-foreground max-w-md">
            Fresh small chops to your doorstep in under 60 minutes across Lagos mainland & island.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`tel:+${WHATSAPP_NUMBER}`}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-ember text-primary-foreground font-semibold px-7 py-3.5 shadow-ember"
            >
              <Phone className="w-4 h-4" /> Call to order
            </a>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 backdrop-blur px-7 py-3.5 font-semibold hover:bg-surface transition"
            >
              <ShoppingBag className="w-4 h-4" /> Order on WhatsApp
            </a>
          </div>

          <div className="mt-12 grid sm:grid-cols-3 gap-4 w-full max-w-3xl text-left">
            {[
              { i: MapPin, t: "Visit us", d: "12B Allen Avenue, Ikeja, Lagos" },
              { i: Clock, t: "Open daily", d: "11:00 AM – 10:00 PM" },
              { i: Phone, t: "Call / WhatsApp", d: "+234 810 327 3004" },
            ].map(({ i: Icon, t, d }) => (
              <div key={t} className="rounded-2xl border border-border bg-card/80 backdrop-blur p-5">
                <Icon className="w-5 h-5 text-primary" />
                <div className="mt-3 font-display text-lg">{t}</div>
                <div className="text-sm text-muted-foreground mt-1">{d}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* ---------------- FOOTER ---------------- */
function Footer() {
  return (
    <footer className="border-t border-border py-10 px-6">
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
