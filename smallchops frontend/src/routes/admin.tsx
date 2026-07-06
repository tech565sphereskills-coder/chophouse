import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertCircle, ArrowLeft, Check, ChevronDown, Clock, Edit3,
  ExternalLink, Flame, Image as ImageIcon, LayoutGrid, LogOut,
  Menu as MenuIcon, Minus, Package, Plus, RefreshCw, Save,
  Search, ShoppingBag, Star, Tags, Trash2, TrendingUp, Truck,
  Upload, X, Zap,
} from "lucide-react";
import {
  DEFAULT_CATEGORIES, ITEMS, NAIRA,
  getStoredCategories, saveStoredCategories,
  getAllCategories, getAllItems,
  API_BASE_URL, syncWithBackend, IMAGE_MAP, type Item,
} from "@/lib/menu-data";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin — ChopHouse Naija" }] }),
  component: Admin,
});

/* Helper: convert Item to Django API payload */
function toDjangoPayload(item: Item) {
  const getImgKey = (img: string) => {
    const match = Object.entries(IMAGE_MAP).find(([, path]) => path === img);
    return match ? match[0] : img;
  };
  return {
    id: item.id,
    name: item.name,
    short_desc: item.shortDesc,
    long_desc: item.longDesc,
    price: item.price,
    unit: item.unit,
    tag: item.tag,
    img: getImgKey(item.img),
    gallery: (item.gallery ?? []).map(getImgKey),
    ingredients: item.ingredients ?? [],
    serves: item.serves ?? "",
    prep_time: item.prepTime ?? "",
    hot: !!item.hot,
    out_of_stock: !!item.outOfStock,
    is_custom: !!item.isCustom,
  };
}

/* ── animation presets ──────────────────────────── */
const fade = { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } };
const slideUp = (delay = 0) => ({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0, transition: { delay, duration: 0.35 } } });
const scaleIn = { initial: { opacity: 0, scale: 0.92 }, animate: { opacity: 1, scale: 1, transition: { duration: 0.3 } } };

const ADMIN_PIN = "1234";
const PIN_KEY = "chophouse_admin_unlocked";
const SIDEBAR_W = 220;

/* ═══════════════════════════════════════════════ */
/*  AUTH GATE                                       */
/* ═══════════════════════════════════════════════ */
function Admin() {
  const [unlocked, setUnlocked] = useState(false);
  const [pin, setPin] = useState("");
  const [err, setErr] = useState("");
  const [shaking, setShaking] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(PIN_KEY) === "1") setUnlocked(true);
  }, []);

  const tryUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === ADMIN_PIN) {
      sessionStorage.setItem(PIN_KEY, "1");
      setUnlocked(true);
    } else {
      setShaking(true);
      setErr("Incorrect PIN — try again");
      setTimeout(() => { setShaking(false); setPin(""); setErr(""); }, 700);
    }
  };

  if (unlocked) return <Dashboard />;

  return (
    <div className="min-h-screen bg-[#080809] flex items-center justify-center px-4">
      <motion.div
        animate={shaking ? { x: [-10, 10, -7, 7, -4, 4, 0] } : {}}
        transition={{ duration: 0.55 }}
      >
        <motion.form
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          onSubmit={tryUnlock}
          className="w-[360px] max-w-full rounded-2xl border border-white/[0.07] bg-[#0f0f11] p-8"
        >
          {/* Brand */}
          <div className="flex items-center gap-2.5 mb-8">
            <div className="grid place-items-center w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 shadow-lg shadow-orange-900/40">
              <Flame className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-white">ChopHouse</span>
            <span className="ml-auto text-[10px] font-mono uppercase tracking-wider bg-orange-500/10 text-orange-400 border border-orange-500/20 rounded-md px-2 py-0.5">
              Admin
            </span>
          </div>

          <h1 className="text-white font-bold text-xl">Welcome back</h1>
          <p className="text-white/40 text-sm mt-1 mb-7">Enter your PIN to access the dashboard</p>

          <label className="text-[11px] font-semibold uppercase tracking-widest text-white/30 block mb-2">PIN</label>
          <input
            type="password"
            value={pin}
            autoFocus
            onChange={e => { setPin(e.target.value); setErr(""); }}
            placeholder="• • • •"
            className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-center text-xl tracking-[0.8em] text-white placeholder:text-white/20 focus:outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/20 transition"
            style={{ borderColor: err ? "rgb(239 68 68 / 0.5)" : undefined }}
          />

          <AnimatePresence>
            {err && (
              <motion.p
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-2.5 text-xs text-red-400 flex items-center gap-1.5"
              >
                <AlertCircle className="w-3 h-3" /> {err}
              </motion.p>
            )}
          </AnimatePresence>

          <button
            type="submit"
            className="mt-5 w-full rounded-xl font-semibold py-3 text-sm text-white bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-400 hover:to-orange-500 transition shadow-lg shadow-orange-900/30"
          >
            Unlock Dashboard
          </button>

          <Link
            to="/"
            className="mt-4 flex items-center justify-center gap-1.5 text-xs text-white/30 hover:text-white/70 transition"
          >
            <ArrowLeft className="w-3 h-3" /> Back to site
          </Link>
        </motion.form>
      </motion.div>
    </div>
  );
}

/* ═══════════════════════════════════════════════ */
/*  TYPES                                           */
/* ═══════════════════════════════════════════════ */
type DbOrder = {
  id: string;
  name: string;
  phone: string;
  address: string;
  note: string;
  subtotal: number;
  items: { id: string; name: string; qty: number; price: number; total: number }[];
  paid: boolean;
  status: string;
  fulfillment: string;
  created_at: string;
};

type NavPage = "items" | "orders" | "categories";

const STATUS_META: Record<string, { text: string; dot: string; bg: string; border: string }> = {
  Pending:            { text: "text-amber-400",  dot: "bg-amber-400",  bg: "bg-amber-500/10",  border: "border-amber-500/20" },
  Preparing:          { text: "text-blue-400",   dot: "bg-blue-400",   bg: "bg-blue-500/10",   border: "border-blue-500/20" },
  "Out for Delivery": { text: "text-purple-400", dot: "bg-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/20" },
  Delivered:          { text: "text-green-400",  dot: "bg-green-400",  bg: "bg-green-500/10",  border: "border-green-500/20" },
  Cancelled:          { text: "text-red-400",    dot: "bg-red-400",    bg: "bg-red-500/10",    border: "border-red-500/20" },
};
const STATUS_OPTIONS = Object.keys(STATUS_META);

/* ═══════════════════════════════════════════════ */
/*  DASHBOARD SHELL                                 */
/* ═══════════════════════════════════════════════ */
function Dashboard() {
  const [page, setPage] = useState<NavPage>("items");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [tick, setTick] = useState(0);
  const [orders, setOrders] = useState<DbOrder[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [editing, setEditing] = useState<Item | null>(null);
  const [showForm, setShowForm] = useState(false);

  /* sync */
  useEffect(() => {
    const h = () => setTick(t => t + 1);
    window.addEventListener("chophouse:items-updated", h);
    return () => window.removeEventListener("chophouse:items-updated", h);
  }, []);

  const allItems    = useMemo(() => getAllItems(), [tick]);
  const totalCats   = useMemo(() => getAllCategories().length, [tick]);

  /* orders */
  const fetchOrders = useCallback(async () => {
    setOrdersLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/orders/`);
      if (res.ok) setOrders(await res.json());
    } catch { /* */ }
    finally { setOrdersLoading(false); }
  }, []);

  useEffect(() => { if (page === "orders") fetchOrders(); }, [page, fetchOrders]);

  const paidRevenue  = orders.filter(o => o.paid).reduce((s, o) => s + o.subtotal, 0);
  const pendingCount = orders.filter(o => o.status === "Pending").length;

  /* item handlers — write to DB first, then resync so localStorage updates */
  const handleSave = async (item: Item) => {
    try {
      // Try update first (PUT), fall back to create (POST)
      const putRes = await fetch(`${API_BASE_URL}/items/${item.id}/`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(toDjangoPayload(item)),
      });
      
      if (putRes.status === 404) {
        const postRes = await fetch(`${API_BASE_URL}/items/`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(toDjangoPayload(item)),
        });
        if (!postRes.ok) {
          const errData = await postRes.json().catch(() => ({}));
          const errMsg = Object.entries(errData)
            .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(", ") : v}`)
            .join(" | ") || "Failed to create item.";
          throw new Error(errMsg);
        }
      } else if (!putRes.ok) {
        const errData = await putRes.json().catch(() => ({}));
        const errMsg = Object.entries(errData)
          .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(", ") : v}`)
          .join(" | ") || "Failed to update item.";
        throw new Error(errMsg);
      }
      
      // If we got here, it succeeded!
      await syncWithBackend();
      setTick(t => t + 1);
      setShowForm(false);
      setEditing(null);
    } catch (e: any) {
      console.error("Save failed:", e);
      throw e; // Rethrow so ItemFormModal knows it failed
    }
  };

  const handleDelete = async (item: Item) => {
    if (!confirm(`Permanently remove "${item.name}" from the menu?`)) return;
    try {
      await fetch(`${API_BASE_URL}/items/${item.id}/`, { method: "DELETE" });
    } catch (e) {
      console.error("Delete failed:", e);
    }
    await syncWithBackend();
    setTick(t => t + 1);
  };

  /* order handlers */
  const updateStatus = async (id: string, status: string) => {
    try {
      await fetch(`${API_BASE_URL}/orders/${id}/`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
    } catch { /* */ }
  };

  const deleteOrder = async (id: string) => {
    if (!confirm("Delete this order?")) return;
    try {
      await fetch(`${API_BASE_URL}/orders/${id}/`, { method: "DELETE" });
      setOrders(prev => prev.filter(o => o.id !== id));
    } catch { /* */ }
  };

  const navItems: { id: NavPage; icon: React.ElementType; label: string; badge?: number }[] = [
    { id: "items",      icon: LayoutGrid,  label: "Menu Items",  badge: allItems.length },
    { id: "orders",     icon: ShoppingBag, label: "Orders",      badge: pendingCount > 0 ? pendingCount : undefined },
    { id: "categories", icon: Tags,        label: "Categories",  badge: totalCats },
  ];

  const stats = [
    { label: "Menu Items",   value: allItems.length,   icon: LayoutGrid,  color: "text-orange-400", glow: "bg-orange-500/10 border-orange-500/20" },
    { label: "Total Orders", value: orders.length,     icon: ShoppingBag, color: "text-blue-400",   glow: "bg-blue-500/10 border-blue-500/20" },
    { label: "Revenue",      value: NAIRA(paidRevenue),icon: TrendingUp,  color: "text-green-400",  glow: "bg-green-500/10 border-green-500/20" },
    { label: "Pending",      value: pendingCount,      icon: Clock,       color: "text-amber-400",  glow: "bg-amber-500/10 border-amber-500/20" },
  ];

  return (
    <div className="flex min-h-screen bg-[#080809] text-white overflow-hidden">

      {/* ── Mobile overlay ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            {...fade}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* ── Sidebar ── */}
      <motion.aside
        initial={false}
        animate={{ x: mobileOpen ? 0 : undefined }}
        className={[
          "fixed top-0 left-0 bottom-0 z-50 flex flex-col",
          "bg-[#0c0c0e] border-r border-white/[0.06]",
          "w-[220px]",
          "transition-transform duration-200 ease-in-out",
          "lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
        ].join(" ")}
      >
        {/* Brand */}
        <div className="flex items-center gap-2.5 px-4 py-5 border-b border-white/[0.06]">
          <div className="grid place-items-center w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-red-600 shadow-md shadow-orange-900/40 shrink-0">
            <Flame className="w-3.5 h-3.5 text-white" />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-bold text-white leading-none">ChopHouse</div>
            <div className="text-[9px] font-bold uppercase tracking-[0.2em] text-orange-400 mt-1">Admin Panel</div>
          </div>
          <button
            onClick={() => setMobileOpen(false)}
            className="ml-auto lg:hidden text-white/30 hover:text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-2 py-4 space-y-0.5">
          <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/20 px-3 pb-2">
            Workspace
          </p>
          {navItems.map((n, i) => {
            const active = page === n.id;
            return (
              <motion.button
                key={n.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                onClick={() => { setPage(n.id); setMobileOpen(false); }}
                className={[
                  "w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                  active
                    ? "bg-orange-500/15 text-orange-400 border border-orange-500/20"
                    : "text-white/40 hover:text-white/80 hover:bg-white/5 border border-transparent",
                ].join(" ")}
              >
                <n.icon className="w-4 h-4 shrink-0" />
                <span className="flex-1 text-left truncate">{n.label}</span>
                {n.badge != null && (
                  <span className={[
                    "text-[10px] font-bold min-w-[18px] h-[18px] rounded-full grid place-items-center px-1",
                    active ? "bg-orange-500 text-white" : "bg-white/10 text-white/40",
                  ].join(" ")}>
                    {n.badge}
                  </span>
                )}
              </motion.button>
            );
          })}

          <div className="pt-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/20 px-3 pb-2">
              Links
            </p>
            {[
              { to: "/menu", label: "View Menu" },
              { to: "/",    label: "View Site" },
            ].map(l => (
              <Link
                key={l.to}
                to={l.to}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-white/30 hover:text-white/70 hover:bg-white/5 transition"
              >
                <ExternalLink className="w-4 h-4 shrink-0" />
                {l.label}
              </Link>
            ))}
          </div>
        </nav>

        {/* Lock */}
        <div className="p-2 border-t border-white/[0.06]">
          <button
            onClick={() => { sessionStorage.removeItem(PIN_KEY); location.reload(); }}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-white/30 hover:text-white/70 hover:bg-white/5 transition"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            Lock & Exit
          </button>
        </div>
      </motion.aside>

      {/* ── Main content ── */}
      <div className="flex-1 flex flex-col min-w-0 lg:ml-[220px]">

        {/* Top bar */}
        <div className="sticky top-0 z-30 flex items-center gap-3 px-4 sm:px-6 h-14 bg-[#0c0c0e] border-b border-white/[0.06]">
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden text-white/40 hover:text-white transition p-1"
          >
            <MenuIcon className="w-5 h-5" />
          </button>

          <div className="flex items-baseline gap-2 min-w-0">
            <h1 className="text-sm font-semibold text-white capitalize truncate">
              {page === "items" ? "Menu Items" : page === "orders" ? "Orders" : "Categories"}
            </h1>
            <span className="text-xs text-white/30 hidden sm:block">
              {page === "items" && `${allItems.length} items`}
              {page === "orders" && `${orders.length} orders`}
              {page === "categories" && `${totalCats} categories`}
            </span>
          </div>

          <div className="flex-1" />

          {page === "items" && (
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => { setEditing(null); setShowForm(true); }}
              className="inline-flex items-center gap-1.5 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-400 hover:to-orange-500 text-white rounded-lg px-3.5 py-2 text-xs font-bold shadow-lg shadow-orange-900/30 transition"
            >
              <Plus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Add Item</span>
              <span className="sm:hidden">Add</span>
            </motion.button>
          )}

          {page === "orders" && (
            <button
              onClick={fetchOrders}
              disabled={ordersLoading}
              className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 hover:bg-white/10 text-white/60 hover:text-white rounded-lg px-3 py-2 text-xs font-medium transition disabled:opacity-40"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${ordersLoading ? "animate-spin" : ""}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
          )}
        </div>

        {/* Page body */}
        <div className="flex-1 overflow-y-auto">
          <div className="px-4 sm:px-6 py-6">

            {/* Stat cards */}
            <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 mb-6">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  {...slideUp(i * 0.07)}
                  className={`rounded-xl border bg-[#0f0f11] p-4 ${s.glow}`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-white/30">{s.label}</span>
                    <div className={`w-7 h-7 rounded-lg grid place-items-center ${s.glow}`}>
                      <s.icon className={`w-3.5 h-3.5 ${s.color}`} />
                    </div>
                  </div>
                  <div className={`text-2xl font-bold tabular-nums ${s.color}`}>{s.value}</div>
                </motion.div>
              ))}
            </div>

            {/* Page panels */}
            <AnimatePresence mode="wait">
              {page === "items" && (
                <motion.div key="items" {...fade} transition={{ duration: 0.2 }}>
                  <ItemsPanel
                    allItems={allItems}
                    onEdit={item => { setEditing(item); setShowForm(true); }}
                    onDelete={handleDelete}
                  />
                </motion.div>
              )}
              {page === "orders" && (
                <motion.div key="orders" {...fade} transition={{ duration: 0.2 }}>
                  <OrdersPanel
                    orders={orders}
                    loading={ordersLoading}
                    onStatusChange={updateStatus}
                    onDelete={deleteOrder}
                  />
                </motion.div>
              )}
              {page === "categories" && (
                <motion.div key="categories" {...fade} transition={{ duration: 0.2 }}>
                  <CategoriesPanel />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Item form modal */}
      <AnimatePresence>
        {showForm && (
          <ItemFormModal
            initial={editing}
            categories={getAllCategories()}
            onClose={() => { setShowForm(false); setEditing(null); }}
            onSave={handleSave}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

/* ═══════════════════════════════════════════════ */
/*  ITEMS PANEL                                     */
/* ═══════════════════════════════════════════════ */
function ItemsPanel({
  allItems, onEdit, onDelete,
}: {
  allItems: Item[];
  onEdit: (i: Item) => void;
  onDelete: (i: Item) => void;
}) {
  const [search, setSearch] = useState("");
  const [filterTag, setFilterTag] = useState("All");
  const tags = useMemo(() => ["All", ...Array.from(new Set(allItems.map(i => i.tag)))], [allItems]);

  const filtered = useMemo(() => allItems.filter(i =>
    (filterTag === "All" || i.tag === filterTag) &&
    (!search || i.name.toLowerCase().includes(search.toLowerCase()))
  ), [allItems, search, filterTag]);

  return (
    <div>
      {/* Search + filter */}
      <motion.div {...slideUp(0)} className="flex flex-wrap gap-2 mb-5">
        <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-3 py-2 flex-1 min-w-[160px] max-w-xs">
          <Search className="w-3.5 h-3.5 text-white/30 shrink-0" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search items…"
            className="bg-transparent text-sm text-white placeholder:text-white/20 focus:outline-none w-full"
          />
          {search && (
            <button onClick={() => setSearch("")} className="text-white/30 hover:text-white transition">
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          {tags.map(t => (
            <button
              key={t}
              onClick={() => setFilterTag(t)}
              className={[
                "px-3 py-1.5 rounded-lg text-xs font-semibold border transition",
                filterTag === t
                  ? "bg-orange-500/15 text-orange-400 border-orange-500/30"
                  : "bg-white/5 text-white/40 border-white/10 hover:text-white/70",
              ].join(" ")}
            >
              {t}
            </button>
          ))}
        </div>

        <span className="ml-auto text-xs text-white/25 self-center">{filtered.length}/{allItems.length}</span>
      </motion.div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <motion.div
          {...scaleIn}
          className="border border-dashed border-white/10 rounded-2xl p-16 text-center"
        >
          <ImageIcon className="w-10 h-10 mx-auto mb-3 text-white/10" />
          <p className="text-white/50 font-semibold">No items match</p>
          <p className="text-white/25 text-sm mt-1">Try adjusting filters</p>
        </motion.div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <ItemCard key={item.id} item={item} index={i} onEdit={onEdit} onDelete={onDelete} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}

    </div>
  );
}

function ItemCard({ item, index, onEdit, onDelete }: {
  item: Item; index: number;
  onEdit: (i: Item) => void; onDelete: (i: Item) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const isBuiltIn = ITEMS.some(i => i.id === item.id);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.92, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ delay: Math.min(index * 0.04, 0.3), duration: 0.3 }}
      whileHover={{ y: -3 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="rounded-xl border border-white/[0.07] bg-[#0f0f11] overflow-hidden"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-white/5">
        {item.img ? (
          <motion.img
            src={item.img}
            alt={item.name}
            animate={{ scale: hovered ? 1.06 : 1 }}
            transition={{ duration: 0.4 }}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full grid place-items-center">
            <Flame className="w-8 h-8 text-orange-500/20" />
          </div>
        )}

        {/* Hover action overlay */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex items-end p-3 gap-2"
            >
              <button
                onClick={() => onEdit(item)}
                className="flex-1 bg-white text-black rounded-lg py-2 text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-orange-50 transition"
              >
                <Edit3 className="w-3.5 h-3.5" /> Edit
              </button>
              <button
                onClick={() => onDelete(item)}
                className="bg-red-500/20 border border-red-500/30 text-red-400 rounded-lg p-2 hover:bg-red-500/30 transition"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Badges */}
        <div className="absolute top-2 left-2 flex gap-1.5 flex-wrap max-w-[calc(100%-16px)]">
          {item.hot && (
            <span className="text-[9px] font-bold uppercase tracking-wider bg-orange-500/80 backdrop-blur text-white px-2 py-0.5 rounded-md">
              HOT
            </span>
          )}
          {item.outOfStock && (
            <span className="text-[9px] font-bold uppercase tracking-wider bg-red-500/80 backdrop-blur text-white px-2 py-0.5 rounded-md">
              OUT OF STOCK
            </span>
          )}
        </div>
        <div className="absolute top-2 right-2">
          <span className={[
            "text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md backdrop-blur",
            isBuiltIn
              ? "bg-black/60 text-white/50 border border-white/10"
              : "bg-orange-500/20 text-orange-300 border border-orange-500/30",
          ].join(" ")}>
            {isBuiltIn ? "DEFAULT" : "CUSTOM"}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="text-sm font-semibold text-white truncate">{item.name}</div>
            <div className="text-[11px] text-white/30 mt-0.5 truncate">{item.tag} · {item.unit}</div>
          </div>
          <div className="text-sm font-bold text-orange-400 shrink-0 tabular-nums">{NAIRA(item.price)}</div>
        </div>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════ */
/*  ORDERS PANEL                                    */
/* ═══════════════════════════════════════════════ */
function OrdersPanel({
  orders, loading, onStatusChange, onDelete,
}: {
  orders: DbOrder[];
  loading: boolean;
  onStatusChange: (id: string, s: string) => void;
  onDelete: (id: string) => void;
}) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState("All");

  const filtered = filterStatus === "All" ? orders : orders.filter(o => o.status === filterStatus);

  if (loading) return (
    <motion.div {...fade} className="flex items-center justify-center py-24 text-white/30 gap-3">
      <RefreshCw className="w-5 h-5 animate-spin" /> Loading orders…
    </motion.div>
  );

  if (!loading && orders.length === 0) return (
    <motion.div
      {...scaleIn}
      className="border border-dashed border-white/10 rounded-2xl py-20 text-center"
    >
      <ShoppingBag className="w-10 h-10 mx-auto mb-4 text-white/10" />
      <p className="text-white/50 font-semibold">No orders yet</p>
      <p className="text-white/25 text-sm mt-1">Orders placed on the website appear here instantly</p>
    </motion.div>
  );

  return (
    <div>
      {/* Filter tabs */}
      <motion.div {...slideUp(0)} className="flex flex-wrap gap-1.5 mb-5">
        {["All", ...STATUS_OPTIONS].map(s => {
          const meta = STATUS_META[s];
          const active = filterStatus === s;
          return (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={[
                "px-3 py-1.5 rounded-lg text-xs font-semibold border transition",
                active && meta
                  ? `${meta.bg} ${meta.text} ${meta.border}`
                  : active
                    ? "bg-orange-500/15 text-orange-400 border-orange-500/30"
                    : "bg-white/5 text-white/40 border-white/10 hover:text-white/70",
              ].join(" ")}
            >
              {s === "All" ? `All (${orders.length})` : s}
            </button>
          );
        })}
      </motion.div>

      {/* Orders list */}
      <div className="rounded-xl border border-white/[0.07] overflow-hidden">
        {/* Table header — desktop only */}
        <div className="hidden md:grid grid-cols-[1fr_140px_110px_90px_80px_28px] gap-4 px-5 py-3 bg-white/[0.03] border-b border-white/[0.06]">
          {["Order / Date", "Customer", "Amount", "Status", "Payment", ""].map(h => (
            <span key={h} className="text-[10px] font-bold uppercase tracking-[0.12em] text-white/25">{h}</span>
          ))}
        </div>

        <AnimatePresence initial={false}>
          {filtered.map((order, idx) => {
            const meta = STATUS_META[order.status];
            const isExpanded = expanded === order.id;

            return (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ delay: idx * 0.03 }}
                className={idx < filtered.length - 1 ? "border-b border-white/[0.04]" : ""}
              >
                {/* Row */}
                <button
                  onClick={() => setExpanded(isExpanded ? null : order.id)}
                  className="w-full text-left hover:bg-white/[0.025] transition px-4 sm:px-5 py-3.5"
                >
                  <div className="grid grid-cols-2 md:grid-cols-[1fr_140px_110px_90px_80px_28px] gap-2 md:gap-4 items-center">
                    {/* Order ID + date */}
                    <div>
                      <div className="text-xs font-mono text-orange-400 font-bold">{order.id}</div>
                      <div className="text-[11px] text-white/30 mt-0.5">
                        {new Date(order.created_at).toLocaleString("en-NG", { dateStyle: "short", timeStyle: "short" })}
                      </div>
                    </div>

                    {/* Customer */}
                    <div className="hidden md:block">
                      <div className="text-sm text-white/80 font-medium truncate">{order.name || "Guest"}</div>
                      <div className="text-[11px] text-white/30">{order.phone}</div>
                    </div>

                    {/* Amount */}
                    <div className="hidden md:block text-sm font-bold text-white/90 tabular-nums">
                      {NAIRA(order.subtotal)}
                    </div>

                    {/* Status */}
                    <div className="hidden md:flex">
                      {meta ? (
                        <span className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full border ${meta.bg} ${meta.text} ${meta.border}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${meta.dot}`} />
                          {order.status}
                        </span>
                      ) : <span className="text-white/30 text-xs">{order.status}</span>}
                    </div>

                    {/* Payment */}
                    <div className="hidden md:flex">
                      <span className={[
                        "inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full border",
                        order.paid
                          ? "bg-green-500/10 text-green-400 border-green-500/20"
                          : "bg-amber-500/10 text-amber-400 border-amber-500/20",
                      ].join(" ")}>
                        {order.paid ? <Check className="w-2.5 h-2.5" /> : <Clock className="w-2.5 h-2.5" />}
                        {order.paid ? "Paid" : "Unpaid"}
                      </span>
                    </div>

                    {/* Mobile summary */}
                    <div className="md:hidden flex items-center justify-end gap-2">
                      <span className="text-sm font-bold text-orange-400 tabular-nums">{NAIRA(order.subtotal)}</span>
                      {meta && <span className={`w-2 h-2 rounded-full ${meta.dot}`} />}
                    </div>

                    {/* Chevron */}
                    <motion.div
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="hidden md:flex justify-end text-white/20"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </motion.div>
                  </div>
                </button>

                {/* Expanded detail */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden border-t border-white/[0.06]"
                    >
                      <div className="p-4 sm:p-5 grid sm:grid-cols-3 gap-5 bg-white/[0.02]">
                        {/* Customer */}
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/25 mb-3">Customer</p>
                          {[
                            ["Name", order.name || "—"],
                            ["Phone", order.phone || "—"],
                            ["Fulfillment", order.fulfillment],
                            ...(order.fulfillment === "delivery" ? [["Address", order.address || "—"]] : []),
                            ...(order.note ? [["Note", `"${order.note}"`]] : []),
                          ].map(([k, v]) => (
                            <div key={k} className="flex gap-2 mb-2">
                              <span className="text-xs text-white/30 w-20 shrink-0">{k}</span>
                              <span className="text-xs text-white/70 font-medium">{v}</span>
                            </div>
                          ))}
                        </div>

                        {/* Items */}
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/25 mb-3">Items</p>
                          <div className="space-y-2">
                            {(order.items || []).map((line, i) => (
                              <div key={i} className="flex justify-between text-xs">
                                <span className="text-white/60">{line.qty}× {line.name}</span>
                                <span className="text-white/40 tabular-nums">{NAIRA(line.total)}</span>
                              </div>
                            ))}
                          </div>
                          <div className="mt-3 pt-3 border-t border-white/[0.07] flex justify-between text-sm font-bold">
                            <span className="text-white/50">Total</span>
                            <span className="text-orange-400">{NAIRA(order.subtotal)}</span>
                          </div>
                        </div>

                        {/* Status + delete */}
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/25 mb-3">Update Status</p>
                          <div className="space-y-1.5">
                            {STATUS_OPTIONS.map(s => {
                              const m = STATUS_META[s];
                              const active = order.status === s;
                              return (
                                <button
                                  key={s}
                                  onClick={() => onStatusChange(order.id, s)}
                                  className={[
                                    "w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold border transition",
                                    active
                                      ? `${m.bg} ${m.text} ${m.border}`
                                      : "bg-white/5 text-white/40 border-white/[0.07] hover:text-white/70 hover:border-white/20",
                                  ].join(" ")}
                                >
                                  <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${active ? m.dot : "bg-white/20"}`} />
                                  {s}
                                  {active && <Check className="w-3 h-3 ml-auto" />}
                                </button>
                              );
                            })}
                          </div>
                          <button
                            onClick={() => onDelete(order.id)}
                            className="mt-3 w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 transition"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> Delete order
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════ */
/*  CATEGORIES PANEL                                */
/* ═══════════════════════════════════════════════ */
function CategoriesPanel() {
  const [cats, setCats] = useState(getStoredCategories);
  const [val, setVal] = useState("");
  const all = getAllCategories();

  const persistCats = (next: string[]) => { setCats(next); saveStoredCategories(next); };

  return (
    <motion.div {...slideUp(0)} className="max-w-lg">
      <p className="text-sm text-white/40 mb-5">
        Built-in categories (Platter, Bites, Grill) cannot be removed. Custom categories can be deleted.
      </p>

      <form
        onSubmit={e => {
          e.preventDefault();
          const v = val.trim();
          if (!v || all.includes(v)) return;
          persistCats([...cats, v]);
          setVal("");
        }}
        className="flex gap-2 mb-6"
      >
        <input
          value={val}
          onChange={e => setVal(e.target.value)}
          placeholder="New category name…"
          className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-orange-500/40 transition"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl px-4 py-2.5 text-sm font-bold hover:from-orange-400 hover:to-orange-500 transition"
        >
          <Plus className="w-4 h-4" /> Add
        </button>
      </form>

      <div className="flex flex-wrap gap-2">
        <AnimatePresence>
          {all.map(c => {
            const isBuiltIn = (DEFAULT_CATEGORIES as readonly string[]).includes(c);
            const isCustom  = cats.includes(c);
            return (
              <motion.span
                key={c}
                layout
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                className={[
                  "inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border",
                  isBuiltIn
                    ? "bg-white/5 text-white/50 border-white/10"
                    : "bg-orange-500/10 text-orange-300 border-orange-500/20",
                ].join(" ")}
              >
                {c}
                {isBuiltIn && <span className="text-[9px] uppercase tracking-wider text-white/25 font-bold">DEFAULT</span>}
                {isCustom && !isBuiltIn && (
                  <button
                    onClick={() => persistCats(cats.filter(x => x !== c))}
                    className="text-orange-400/60 hover:text-orange-300 transition"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </motion.span>
            );
          })}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function ItemFormModal({
  initial, categories, onClose, onSave,
}: {
  initial: Item | null;
  categories: string[];
  onClose: () => void;
  onSave: (i: Item) => Promise<void>;
}) {
  const [form, setForm] = useState<Item>(
    initial ?? {
      id: "custom-" + Math.random().toString(36).slice(2, 8),
      name: "", shortDesc: "", longDesc: "",
      price: 0, unit: "per pack",
      tag: categories[0] ?? "Bites",
      img: "", gallery: [], ingredients: [],
      serves: "", prepTime: "", hot: false, isCustom: true,
    }
  );
  const [ingInput, setIngInput] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onImageFile = (file: File, multi = false) => {
    const reader = new FileReader();
    reader.onload = () => {
      const url = String(reader.result);
      if (multi) setForm(f => ({ ...f, gallery: [...f.gallery, url] }));
      else setForm(f => ({ ...f, img: url, gallery: f.gallery.length === 0 ? [url] : f.gallery }));
    };
    reader.readAsDataURL(file);
  };

  return (
    <motion.div
      {...fade}
      className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-md flex items-start justify-center p-4 overflow-y-auto"
      onClick={saving ? undefined : onClose}
    >
      <motion.form
        initial={{ scale: 0.94, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.94, y: 20, opacity: 0 }}
        transition={{ type: "spring", stiffness: 280, damping: 28 }}
        onClick={e => e.stopPropagation()}
        onSubmit={async e => {
          e.preventDefault();
          setError(null);
          setSaving(true);
          try {
            const saved = { ...form };
            if (!saved.img && saved.gallery[0]) saved.img = saved.gallery[0];
            if (saved.gallery.length === 0 && saved.img) saved.gallery = [saved.img];
            await onSave(saved);
          } catch (err: any) {
            setError(err.message || "An unexpected error occurred while saving.");
          } finally {
            setSaving(false);
          }
        }}
        className="w-full max-w-2xl my-6 rounded-2xl bg-[#0f0f11] border border-white/[0.08] p-6 sm:p-7"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-6">
          <div>
            <h2 className="text-lg font-bold text-white">
              {initial ? `Editing: ${initial.name}` : "Add New Item"}
            </h2>
            <p className="text-xs text-white/30 mt-1">
              {initial
                ? ITEMS.some(i => i.id === initial.id)
                  ? "Editing a built-in item — changes saved as overrides"
                  : "Editing a custom item"
                : "This item will appear on your public menu immediately"}
            </p>
          </div>
          <button
            type="button"
            disabled={saving}
            onClick={onClose}
            className="bg-white/5 border border-white/10 rounded-lg p-2 text-white/40 hover:text-white hover:border-white/20 transition shrink-0 disabled:opacity-50"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-5">
          {/* Error Banner */}
          {error && (
            <div className="bg-red-500/10 border border-red-500/25 rounded-xl p-4 text-sm text-red-400 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-500" />
              <div>
                <div className="font-semibold text-red-400">Unable to save item</div>
                <div className="mt-0.5 opacity-80 text-xs">{error}</div>
              </div>
            </div>
          )}

          {/* Image upload */}
          <div>
            <Label>Main Image</Label>
            <div className="flex items-center gap-3 mt-2">
              <div className="w-20 h-20 rounded-xl overflow-hidden bg-white/5 border border-white/10 grid place-items-center shrink-0">
                {form.img
                  ? <img src={form.img} alt="" className="w-full h-full object-cover" />
                  : <ImageIcon className="w-6 h-6 text-white/20" />
                }
              </div>
              <div className="flex flex-col gap-2">
                <label className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs font-medium text-white/60 hover:text-white hover:border-white/20 cursor-pointer transition">
                  <Upload className="w-3.5 h-3.5" /> Upload photo
                  <input type="file" accept="image/*" className="hidden" disabled={saving} onChange={e => e.target.files?.[0] && onImageFile(e.target.files[0])} />
                </label>
                {form.img && !saving && (
                  <button type="button" onClick={() => setForm(f => ({ ...f, img: "" }))} className="text-xs text-red-400 text-left hover:text-red-300 transition">
                    Remove image
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Core fields */}
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Name" value={form.name} onChange={v => setForm({ ...form, name: v })} required />
            <Field label="Price (₦)" type="number" value={String(form.price)} onChange={v => setForm({ ...form, price: Number(v) || 0 })} required />
            <Field label="Unit" value={form.unit} onChange={v => setForm({ ...form, unit: v })} placeholder="per platter" />
            <div>
              <Label>Category</Label>
              <select
                value={form.tag}
                disabled={saving}
                onChange={e => setForm({ ...form, tag: e.target.value })}
                className="mt-2 w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500/40 transition disabled:opacity-50"
              >
                {categories.map(c => <option key={c} value={c} className="bg-[#1a1a1d]">{c}</option>)}
              </select>
            </div>
            <Field label="Serves" value={form.serves} onChange={v => setForm({ ...form, serves: v })} placeholder="4 – 6 people" />
            <Field label="Prep time" value={form.prepTime} onChange={v => setForm({ ...form, prepTime: v })} placeholder="45 minutes" />
          </div>

          {/* Descriptions */}
          <div>
            <Label>Short Description</Label>
            <textarea
              value={form.shortDesc}
              disabled={saving}
              onChange={e => setForm({ ...form, shortDesc: e.target.value })}
              rows={2}
              className="mt-2 w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-orange-500/40 transition resize-none disabled:opacity-50"
            />
          </div>
          <div>
            <Label>Full Description</Label>
            <textarea
              value={form.longDesc}
              disabled={saving}
              onChange={e => setForm({ ...form, longDesc: e.target.value })}
              rows={3}
              className="mt-2 w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-orange-500/40 transition resize-none disabled:opacity-50"
            />
          </div>

          {/* Ingredients */}
          <div>
            <Label>Ingredients</Label>
            <div className="flex gap-2 mt-2">
              <input
                value={ingInput}
                disabled={saving}
                onChange={e => setIngInput(e.target.value)}
                onKeyDown={e => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    if (ingInput.trim()) { setForm({ ...form, ingredients: [...form.ingredients, ingInput.trim()] }); setIngInput(""); }
                  }
                }}
                placeholder="Type then press Enter"
                className="flex-1 rounded-xl bg-white/5 border border-white/10 px-3 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-orange-500/40 transition disabled:opacity-50"
              />
            </div>
            {form.ingredients.length > 0 && (
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {form.ingredients.map((ing, i) => (
                  <span key={ing + i} className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-full px-3 py-1 text-xs text-white/60">
                    {ing}
                    {!saving && (
                      <button type="button" onClick={() => setForm({ ...form, ingredients: form.ingredients.filter((_, j) => j !== i) })} className="text-white/30 hover:text-white transition">
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Toggles */}
          <div className="flex flex-wrap gap-5">
            {[
              { key: "hot" as const, label: "🌶️ Mark as Hot/Spicy" },
              { key: "outOfStock" as const, label: "🚫 Out of Stock" },
            ].map(({ key, label }) => (
              <label key={key} className="flex items-center gap-2.5 cursor-pointer">
                <div
                  onClick={() => !saving && setForm({ ...form, [key]: !form[key] })}
                  className={[
                    "w-10 h-5 rounded-full relative transition-colors duration-200 cursor-pointer",
                    form[key] ? "bg-orange-500" : "bg-white/10",
                    saving ? "opacity-50 cursor-not-allowed" : "",
                  ].join(" ")}
                >
                  <motion.div
                    animate={{ x: form[key] ? 20 : 2 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    className="absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm"
                  />
                </div>
                <span className="text-sm text-white/60">{label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-2.5 justify-end mt-7 pt-5 border-t border-white/[0.07]">
          <button
            type="button"
            disabled={saving}
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white/50 hover:text-white hover:border-white/20 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Cancel
          </button>
          <motion.button
            type="submit"
            disabled={saving}
            whileHover={saving ? undefined : { scale: 1.02 }}
            whileTap={saving ? undefined : { scale: 0.98 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-400 hover:to-orange-500 text-white text-sm font-bold shadow-lg shadow-orange-900/30 transition disabled:opacity-75 disabled:cursor-not-allowed"
          >
            {saving ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Save className="w-3.5 h-3.5" />
                <span>{initial ? "Save changes" : "Add to menu"}</span>
              </>
            )}
          </motion.button>
        </div>
      </motion.form>
    </motion.div>
  );
}

/* ── Shared field components ────────────────────── */
function Label({ children }: { children: React.ReactNode }) {
  return (
    <span className="block text-[11px] font-bold uppercase tracking-[0.1em] text-white/30 mb-1.5">
      {children}
    </span>
  );
}

function Field({
  label, value, onChange, placeholder, required = false, type = "text",
}: {
  label: string; value: string; onChange: (v: string) => void;
  placeholder?: string; required?: boolean; type?: string;
}) {
  return (
    <div>
      <Label>{label}</Label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-orange-500/40 transition"
      />
    </div>
  );
}
