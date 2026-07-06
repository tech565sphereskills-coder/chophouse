import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  ArrowLeft,
  Check,
  Copy,
  CreditCard,
  MapPin,
  MessageCircle,
  Phone,
  ShoppingBag,
  User,
  CheckCircle2,
  Store,
  Truck,
} from "lucide-react";
import { useCart, type OrderInfo } from "@/lib/cart";
import { BANK, NAIRA } from "@/lib/menu-data";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — ChopHouse Naija" },
      { name: "description", content: "Review your order, pay, and confirm via WhatsApp." },
    ],
  }),
  component: Checkout,
  errorComponent: ({ reset }) => (
    <div className="min-h-screen grid place-items-center px-4">
      <button onClick={reset} className="rounded-full bg-gradient-ember px-6 py-3 text-primary-foreground">
        Try again
      </button>
    </div>
  ),
  notFoundComponent: () => <div>Not found</div>,
});

function Checkout() {
  const navigate = useNavigate();
  const { detailed, subtotal, clear, whatsappUrl, placeOrder } = useCart();
  const [info, setInfo] = useState<OrderInfo>({ name: "", phone: "", address: "", note: "", fulfillment: "delivery" });
  const [confirmedPaid, setConfirmedPaid] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [stage, setStage] = useState<"review" | "success">("review");
  const [placedId, setPlacedId] = useState<string | null>(null);

  const copy = (text: string, key: string) => {
    navigator.clipboard?.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 1500);
  };

  const canPlace = confirmedPaid && !!info.name?.trim() && !!info.phone?.trim() &&
    (info.fulfillment === "pickup" || !!info.address?.trim());

  const handlePlace = () => {
    if (!canPlace) return;
    const record = placeOrder(info, true);
    setPlacedId(record.id);
    const url = whatsappUrl(info, true);
    setStage("success");
    // open WhatsApp in new tab
    window.open(url, "_blank", "noopener,noreferrer");
    setTimeout(() => clear(), 600);
  };

  if (detailed.length === 0 && stage === "review") {
    return (
      <div className="min-h-screen pt-32 px-6 grid place-items-center text-center">
        <div>
          <div className="mx-auto grid place-items-center w-20 h-20 rounded-full bg-surface-elevated mb-6">
            <ShoppingBag className="w-8 h-8 text-muted-foreground" />
          </div>
          <h1 className="font-display text-3xl">Your cart is empty</h1>
          <p className="mt-2 text-muted-foreground">Add some chops first.</p>
          <button
            onClick={() => navigate({ to: "/" })}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-ember text-primary-foreground font-semibold px-6 py-3 shadow-ember"
          >
            <ArrowLeft className="w-4 h-4" /> Back to menu
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
          <ArrowLeft className="w-4 h-4" /> Continue shopping
        </Link>

        <AnimatePresence mode="wait">
          {stage === "review" ? (
            <motion.div
              key="review"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid lg:grid-cols-[1.2fr_1fr] gap-8"
            >
              {/* Left: order + details */}
              <div className="space-y-6">
                <header>
                  <span className="text-xs uppercase tracking-[0.3em] text-primary">Step 1</span>
                  <h1 className="font-display text-4xl md:text-5xl font-semibold mt-2">
                    Confirm your <span className="italic text-gradient-ember">order</span>
                  </h1>
                </header>

                {/* Cart summary */}
                <section className="rounded-3xl border border-border bg-card p-6">
                  <h2 className="font-display text-xl mb-4 flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-primary" /> Order summary
                  </h2>
                  <div className="divide-y divide-border">
                    {detailed.map(({ item, qty, total }) => (
                      <div key={item.id} className="flex gap-3 py-4">
                        {item.img ? (
                          <img src={item.img} alt={item.name} className="w-14 h-14 rounded-xl object-cover shrink-0" loading="lazy" />
                        ) : (
                          <div className="w-14 h-14 rounded-xl bg-surface-elevated grid place-items-center shrink-0">
                            <ShoppingBag className="w-5 h-5 text-muted-foreground" />
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between gap-3">
                            <p className="font-display font-semibold truncate">{item.name}</p>
                            <p className="font-display font-semibold text-gradient-ember whitespace-nowrap">{NAIRA(total)}</p>
                          </div>
                          <p className="text-xs text-muted-foreground mt-0.5">{qty} × {NAIRA(item.price)} · {item.unit}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 pt-5 border-t border-border space-y-2 text-sm">
                    <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>{NAIRA(subtotal)}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Delivery</span><span className="text-muted-foreground">{info.fulfillment === "pickup" ? "Pickup at ChopHouse (Free)" : "Confirmed on WhatsApp"}</span></div>
                    <div className="flex justify-between pt-3 border-t border-border mt-3 items-baseline">
                      <span className="font-display text-lg">Total</span>
                      <span className="font-display text-2xl font-semibold text-gradient-ember">{NAIRA(subtotal)}</span>
                    </div>
                  </div>
                </section>

                {/* Fulfillment */}
                <section className="rounded-3xl border border-border bg-card p-6 space-y-4">
                  <h2 className="font-display text-xl flex items-center gap-2">
                    <Truck className="w-5 h-5 text-primary" /> How would you like it?
                  </h2>
                  <div className="grid grid-cols-2 gap-3">
                    {([
                      { key: "delivery", label: "Deliver to me", Icon: Truck, sub: "We bring it hot" },
                      { key: "pickup", label: "I'll pick up", Icon: Store, sub: "Collect at ChopHouse" },
                    ] as const).map(opt => {
                      const active = info.fulfillment === opt.key;
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => setInfo({ ...info, fulfillment: opt.key })}
                          className={`relative rounded-2xl border p-4 text-left transition ${
                            active ? "border-primary bg-surface-elevated" : "border-border hover:border-primary/50"
                          }`}
                        >
                          <opt.Icon className={`w-5 h-5 ${active ? "text-primary" : "text-muted-foreground"}`} />
                          <div className="mt-2 font-display font-semibold text-sm">{opt.label}</div>
                          <div className="text-xs text-muted-foreground mt-0.5">{opt.sub}</div>
                          {active && (
                            <motion.span layoutId="fulfill-dot" className="absolute top-3 right-3 w-2 h-2 rounded-full bg-gradient-ember" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* Contact details */}
                <section className="rounded-3xl border border-border bg-card p-6 space-y-4">
                  <h2 className="font-display text-xl flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    {info.fulfillment === "pickup" ? "Pickup contact" : "Delivery details"}
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field icon={User} label="Full name" value={info.name ?? ""} onChange={v => setInfo({ ...info, name: v })} placeholder="Ada Obi" />
                    <Field icon={Phone} label="Phone" value={info.phone ?? ""} onChange={v => setInfo({ ...info, phone: v })} placeholder="080..." />
                  </div>
                  {info.fulfillment !== "pickup" && (
                    <Field icon={MapPin} label="Delivery address" value={info.address ?? ""} onChange={v => setInfo({ ...info, address: v })} placeholder="Street, area, city" />
                  )}
                  <div>
                    <label className="text-xs uppercase tracking-wider text-muted-foreground">Note (optional)</label>
                    <textarea
                      value={info.note ?? ""}
                      onChange={e => setInfo({ ...info, note: e.target.value })}
                      rows={2}
                      placeholder="Landmarks, gate code, dietary needs, etc."
                      className="mt-2 w-full rounded-xl bg-surface-elevated border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                    />
                  </div>
                </section>
              </div>

              {/* Right: payment */}
              <aside className="lg:sticky lg:top-28 h-fit space-y-6">
                <section className="rounded-3xl border border-border bg-gradient-to-br from-card via-card to-surface-elevated p-6 shadow-card">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs uppercase tracking-[0.3em] text-primary">Step 2 · Pay</span>
                    <CreditCard className="w-5 h-5 text-primary" />
                  </div>
                  <h2 className="font-display text-2xl mt-2">Bank transfer</h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    Transfer the total to the account below, then confirm.
                  </p>

                  <div className="mt-5 rounded-2xl border border-border bg-background/60 p-5 space-y-4">
                    <Row label="Bank" value={BANK.name} onCopy={() => copy(BANK.name, "bank")} copied={copied === "bank"} />
                    <Row label="Account number" value={BANK.fullAccount} mono onCopy={() => copy(BANK.fullAccount, "acct")} copied={copied === "acct"} />
                    <Row label="Account name" value={BANK.accountName} onCopy={() => copy(BANK.accountName, "name")} copied={copied === "name"} />
                    <div className="pt-4 border-t border-border">
                      <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Amount to pay</div>
                      <div className="mt-1 flex items-center justify-between">
                        <span className="font-display text-3xl font-semibold text-gradient-ember">{NAIRA(subtotal)}</span>
                        <button
                          onClick={() => copy(String(subtotal), "amt")}
                          className="inline-flex items-center gap-1.5 rounded-full bg-surface-elevated hover:bg-card px-3 py-1.5 text-xs"
                        >
                          {copied === "amt" ? <Check className="w-3.5 h-3.5 text-primary" /> : <Copy className="w-3.5 h-3.5" />}
                          {copied === "amt" ? "Copied" : "Copy"}
                        </button>
                      </div>
                    </div>
                  </div>

                  <label className="mt-5 flex items-start gap-3 cursor-pointer group">
                    <span
                      className={`mt-0.5 grid place-items-center w-5 h-5 rounded-md border-2 transition ${
                        confirmedPaid ? "bg-gradient-ember border-transparent" : "border-border group-hover:border-primary"
                      }`}
                    >
                      {confirmedPaid && <Check className="w-3.5 h-3.5 text-primary-foreground" strokeWidth={3} />}
                    </span>
                    <input
                      type="checkbox"
                      checked={confirmedPaid}
                      onChange={e => setConfirmedPaid(e.target.checked)}
                      className="sr-only"
                    />
                    <span className="text-sm leading-snug">
                      Yes, I've made the payment to the account above for the amount of{" "}
                      <span className="font-semibold text-foreground">{NAIRA(subtotal)}</span>.
                    </span>
                  </label>

                  <motion.button
                    onClick={handlePlace}
                    disabled={!canPlace}
                    whileHover={canPlace ? { scale: 1.02 } : undefined}
                    whileTap={canPlace ? { scale: 0.98 } : undefined}
                    className={`mt-5 w-full inline-flex items-center justify-center gap-2 rounded-full font-semibold py-4 transition ${
                      canPlace
                        ? "bg-gradient-ember text-primary-foreground shadow-ember"
                        : "bg-surface-elevated text-muted-foreground cursor-not-allowed"
                    }`}
                  >
                    <MessageCircle className="w-4 h-4" /> Place order via WhatsApp
                  </motion.button>
                  {!canPlace && (
                    <p className="mt-3 text-[11px] text-center text-muted-foreground">
                      Add your name, phone{info.fulfillment === "pickup" ? "" : ", address"} and confirm payment to continue.
                    </p>
                  )}
                </section>
              </aside>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-xl mx-auto text-center pt-10"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 220, damping: 14 }}
                className="mx-auto grid place-items-center w-24 h-24 rounded-full bg-gradient-ember shadow-ember"
              >
                <CheckCircle2 className="w-12 h-12 text-primary-foreground" strokeWidth={2} />
              </motion.div>
              <h1 className="font-display text-4xl md:text-5xl font-semibold mt-8">
                Order placed!
              </h1>
              {placedId && (
                <p className="mt-3 text-xs uppercase tracking-[0.3em] text-primary">
                  Order ID · {placedId}
                </p>
              )}
              <p className="mt-4 text-muted-foreground">
                We've opened WhatsApp with your order. If it didn't open, tap the button below.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a
                  href={whatsappUrl(info, true)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-ember text-primary-foreground font-semibold px-7 py-3.5 shadow-ember"
                >
                  <MessageCircle className="w-4 h-4" /> Continue to WhatsApp
                </a>
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-7 py-3.5 font-semibold"
                >
                  Back to menu
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function Field({
  icon: Icon,
  label,
  value,
  onChange,
  placeholder,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="text-xs uppercase tracking-wider text-muted-foreground">{label}</label>
      <div className="mt-2 relative">
        <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-xl bg-surface-elevated border border-border pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
        />
      </div>
    </div>
  );
}

function Row({ label, value, mono, onCopy, copied }: { label: string; value: string; mono?: boolean; onCopy: () => void; copied: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="min-w-0">
        <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className={`mt-0.5 font-display text-lg truncate ${mono ? "tracking-wider" : ""}`}>{value}</div>
      </div>
      <button
        onClick={onCopy}
        className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-surface-elevated hover:bg-card px-3 py-1.5 text-xs"
      >
        {copied ? <Check className="w-3.5 h-3.5 text-primary" /> : <Copy className="w-3.5 h-3.5" />}
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
