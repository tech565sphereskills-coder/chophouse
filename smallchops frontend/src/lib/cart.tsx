import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { getAllItems, WHATSAPP_NUMBER, NAIRA, BANK, saveOrder, type Item, type OrderRecord } from "./menu-data";

type Line = { id: string; qty: number };
export type Fulfillment = "delivery" | "pickup";

export type OrderInfo = {
  name?: string;
  phone?: string;
  address?: string;
  note?: string;
  fulfillment?: Fulfillment;
};

type Ctx = {
  lines: Line[];
  count: number;
  subtotal: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  detailed: { item: Item; qty: number; total: number }[];
  whatsappUrl: (info?: OrderInfo, paid?: boolean) => string;
  placeOrder: (info: OrderInfo, paid: boolean) => OrderRecord;
};

const CartCtx = createContext<Ctx | null>(null);
const KEY = "chophouse_cart_v1";

const genId = () => {
  const d = new Date();
  const stamp = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `CH-${stamp}-${rand}`;
};

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [open, setOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [, setTick] = useState(0);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setLines(JSON.parse(raw));
    } catch {
    }
    setHydrated(true);
    const onUpdate = () => setTick(t => t + 1);
    window.addEventListener("chophouse:items-updated", onUpdate);
    return () => window.removeEventListener("chophouse:items-updated", onUpdate);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(KEY, JSON.stringify(lines));
  }, [lines, hydrated]);

  const add: Ctx["add"] = (id, qty = 1) =>
    setLines(prev => {
      const ex = prev.find(l => l.id === id);
      if (ex) return prev.map(l => (l.id === id ? { ...l, qty: l.qty + qty } : l));
      return [...prev, { id, qty }];
    });

  const setQty: Ctx["setQty"] = (id, qty) =>
    setLines(prev => (qty <= 0 ? prev.filter(l => l.id !== id) : prev.map(l => (l.id === id ? { ...l, qty } : l))));

  const remove: Ctx["remove"] = id => setLines(prev => prev.filter(l => l.id !== id));
  const clear = () => setLines([]);

  const detailed = useMemo(() => {
    const all = getAllItems();
    return lines
      .map(l => {
        const item = all.find(i => i.id === l.id);
        if (!item) return null;
        return { item, qty: l.qty, total: item.price * l.qty };
      })
      .filter(Boolean) as { item: Item; qty: number; total: number }[];
  }, [lines, hydrated]);

  const subtotal = detailed.reduce((s, l) => s + l.total, 0);
  const count = lines.reduce((s, l) => s + l.qty, 0);

  const buildMessage = (info: OrderInfo | undefined, paid: boolean, id?: string) => {
    const fulfillment: Fulfillment = info?.fulfillment ?? "delivery";
    const linesText = detailed
      .map(d => `• ${d.qty} × ${d.item.name} — ${NAIRA(d.total)}`)
      .join("\n");
    const parts: string[] = [
      "🌶️ *New ChopHouse Order* 🌶️",
    ];
    if (id) parts.push(`*Order ID:* ${id}`);
    parts.push(
      "",
      "*🛒 Order*",
      linesText || "(no items selected)",
      "",
      `*Subtotal:* ${NAIRA(subtotal)}`,
      "",
      "*🚚 Fulfillment*",
      fulfillment === "delivery" ? "Delivery" : "Pickup at ChopHouse",
    );
    const customer: string[] = [];
    if (info?.name) customer.push(`Name: ${info.name}`);
    if (info?.phone) customer.push(`Phone: ${info.phone}`);
    if (fulfillment === "delivery" && info?.address) customer.push(`Address: ${info.address}`);
    if (customer.length) {
      parts.push("", "*👤 Customer*", ...customer);
    }
    if (info?.note?.trim()) {
      parts.push("", "*📝 Note*", info.note.trim());
    }
    if (paid) {
      parts.push(
        "",
        "*💳 Payment*",
        `✅ Paid ${NAIRA(subtotal)} to ${BANK.name}`,
        `Account: ${BANK.fullAccount} (${BANK.accountName})`,
      );
    }
    parts.push("", "Please confirm and dispatch. Thanks!");
    return parts.join("\n");
  };

  const whatsappUrl: Ctx["whatsappUrl"] = (info, paid) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMessage(info, !!paid))}`;

  const placeOrder: Ctx["placeOrder"] = (info, paid) => {
    const record: OrderRecord = {
      id: genId(),
      createdAt: Date.now(),
      fulfillment: info.fulfillment ?? "delivery",
      name: info.name,
      phone: info.phone,
      address: info.fulfillment === "pickup" ? undefined : info.address,
      note: info.note,
      paid,
      subtotal,
      lines: detailed.map(d => ({
        id: d.item.id,
        name: d.item.name,
        qty: d.qty,
        price: d.item.price,
        total: d.total,
      })),
    };
    saveOrder(record);
    return record;
  };

  const value: Ctx = { lines, count, subtotal, open, setOpen, add, setQty, remove, clear, detailed, whatsappUrl, placeOrder };
  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}

export function useCart() {
  const ctx = useContext(CartCtx);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
