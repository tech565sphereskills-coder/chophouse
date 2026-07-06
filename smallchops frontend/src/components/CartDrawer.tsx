import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useCart } from "@/lib/cart";
import { NAIRA } from "@/lib/menu-data";

export function CartButton() {
  const { count, setOpen } = useCart();
  return (
    <button
      onClick={() => setOpen(true)}
      aria-label="Open cart"
      className="relative grid place-items-center w-10 h-10 rounded-full bg-surface-elevated hover:bg-gradient-ember hover:text-primary-foreground transition"
    >
      <ShoppingBag className="w-4 h-4" />
      {count > 0 && (
        <motion.span
          key={count}
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1.5 rounded-full bg-accent text-accent-foreground text-[10px] font-bold grid place-items-center"
        >
          {count}
        </motion.span>
      )}
    </button>
  );
}

export function CartDrawer() {
  const { open, setOpen, detailed, subtotal, setQty, remove, clear } = useCart();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[60]"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 280 }}
            className="fixed top-0 right-0 bottom-0 z-[70] w-full sm:max-w-md bg-surface border-l border-border flex flex-col"
          >
            <header className="flex items-center justify-between px-6 py-5 border-b border-border">
              <div>
                <h2 className="font-display text-2xl font-semibold">Your order</h2>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mt-1">
                  {detailed.length} {detailed.length === 1 ? "item" : "items"}
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="grid place-items-center w-10 h-10 rounded-full bg-surface-elevated hover:bg-card"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {detailed.length === 0 ? (
                <div className="text-center py-20">
                  <div className="mx-auto grid place-items-center w-16 h-16 rounded-full bg-surface-elevated mb-5">
                    <ShoppingBag className="w-7 h-7 text-muted-foreground" />
                  </div>
                  <p className="font-display text-lg">Your cart is empty</p>
                  <p className="text-sm text-muted-foreground mt-2">Add some chops to get started.</p>
                </div>
              ) : (
                detailed.map(({ item, qty, total }) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 40 }}
                    className="flex gap-4 rounded-2xl border border-border bg-card p-3"
                  >
                    <img
                      src={item.img}
                      alt={item.name}
                      className="w-20 h-20 rounded-xl object-cover"
                      loading="lazy"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between gap-3">
                        <div className="min-w-0">
                          <p className="font-display text-base font-semibold truncate">{item.name}</p>
                          <p className="text-xs text-muted-foreground">{item.unit}</p>
                        </div>
                        <button
                          onClick={() => remove(item.id)}
                          aria-label="Remove"
                          className="shrink-0 text-muted-foreground hover:text-accent"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center gap-2 rounded-full border border-border">
                          <button
                            onClick={() => setQty(item.id, qty - 1)}
                            className="w-7 h-7 grid place-items-center hover:bg-surface-elevated rounded-full"
                            aria-label="Decrease"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-sm font-semibold w-5 text-center">{qty}</span>
                          <button
                            onClick={() => setQty(item.id, qty + 1)}
                            className="w-7 h-7 grid place-items-center hover:bg-surface-elevated rounded-full"
                            aria-label="Increase"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="font-display font-semibold text-gradient-ember">{NAIRA(total)}</span>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {detailed.length > 0 && (
              <div className="border-t border-border px-6 py-5 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground uppercase tracking-wider text-xs">Subtotal</span>
                  <span className="font-display text-2xl font-semibold text-gradient-ember">
                    {NAIRA(subtotal)}
                  </span>
                </div>

                <Link
                  to="/checkout"
                  onClick={() => setOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-ember text-primary-foreground font-semibold py-3.5 shadow-ember"
                >
                  Checkout <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  onClick={clear}
                  className="w-full text-xs text-muted-foreground hover:text-foreground"
                >
                  Clear cart
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
