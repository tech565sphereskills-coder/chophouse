import imgMega from "@/assets/menu-mega.jpg";
import imgPuff from "@/assets/menu-puffpuff.jpg";
import imgSpring from "@/assets/menu-springrolls.jpg";
import imgSamosa from "@/assets/menu-samosa.jpg";
import imgGizzard from "@/assets/menu-gizzard.jpg";
import imgSausage from "@/assets/menu-sausage.jpg";
import imgSolo from "@/assets/menu-solo.jpg";
import imgCouple from "@/assets/menu-couple.jpg";
import imgOffice from "@/assets/menu-office.jpg";
import imgEvent from "@/assets/about-kitchen.jpg";

export type Item = {
  id: string;
  name: string;
  shortDesc: string;
  longDesc: string;
  price: number;
  unit: string;
  tag: string;
  img: string;
  gallery: string[];
  ingredients: string[];
  serves: string;
  prepTime: string;
  hot?: boolean;
  outOfStock?: boolean;
  isCustom?: boolean;
};

export const WHATSAPP_NUMBER = "2348103273004";
export const NAIRA = (n: number) => `₦${n.toLocaleString("en-NG")}`;

export const BANK = {
  name: "OPay",
  account: "6108713732",
  fullAccount: "61087137321",
  accountName: "ChopHouse",
};

export const DEFAULT_CATEGORIES = ["Platter", "Bites", "Grill"] as const;

export const ITEMS: Item[] = [
  {
    id: "mega",
    name: "Mega Party Platter",
    shortDesc:
      "60 puff puff, 50 samosa, 50 spring rolls, peppered gizzard & sausage. Feeds 25–30.",
    longDesc:
      "Our biggest spread. Built for birthdays, intros and house parties. Stacked with golden puff puff, hand-folded beef samosa, crispy chicken spring rolls, peppered gizzard in scotch-bonnet sauce and char-grilled sausage. Comes with our house sweet-chili and yaji dips.",
    price: 65000,
    unit: "per platter",
    tag: "Platter",
    img: imgMega,
    gallery: [imgMega, imgEvent, imgOffice, imgPuff],
    ingredients: ["Puff puff", "Beef samosa", "Spring rolls", "Peppered gizzard", "Chicken sausage", "House dips"],
    serves: "25 – 30 guests",
    prepTime: "4 – 5 hours notice",
    hot: true,
  },
  {
    id: "office",
    name: "Office Lunch Pack",
    shortDesc: "Assorted small chops box for the team — 10 servings.",
    longDesc:
      "The Monday-morning office favourite. A neatly portioned box with samosa, spring rolls, puff puff, gizzard and sausage in individual paper cups. Branded box, dipping sauces included.",
    price: 28500,
    unit: "per box (10 servings)",
    tag: "Platter",
    img: imgOffice,
    gallery: [imgOffice, imgMega, imgSamosa, imgSpring],
    ingredients: ["Samosa", "Spring rolls", "Puff puff", "Gizzard", "Sausage", "Sauce cups"],
    serves: "8 – 10 people",
    prepTime: "Order by 9 AM",
  },
  {
    id: "couple",
    name: "Couples Date Platter",
    shortDesc: "A romantic assorted plate for two — samosa, spring rolls, gizzard, sausage.",
    longDesc:
      "Date night sorted. A curated assorted plate for two with hot bites, dips and a small bowl of peppered gizzard. Plated to share.",
    price: 9500,
    unit: "per platter",
    tag: "Platter",
    img: imgCouple,
    gallery: [imgCouple, imgGizzard, imgSausage, imgSamosa],
    ingredients: ["Samosa", "Spring rolls", "Gizzard", "Sausage", "Puff puff", "Dips"],
    serves: "2 people",
    prepTime: "60 – 90 minutes",
  },
  {
    id: "solo",
    name: "Solo Chop Pack",
    shortDesc: "Personal pack — puff puff, samosa, spring roll, gizzard & a sausage.",
    longDesc:
      "The perfect one-person treat. Just enough of everything to satisfy a craving — packed warm in a takeaway pack with a side of pepper sauce.",
    price: 4500,
    unit: "per pack",
    tag: "Platter",
    img: imgSolo,
    gallery: [imgSolo, imgPuff, imgSpring, imgSamosa],
    ingredients: ["Puff puff", "Samosa", "Spring roll", "Gizzard", "Sausage"],
    serves: "1 person",
    prepTime: "45 – 60 minutes",
  },
  {
    id: "puff",
    name: "Puff Puff",
    shortDesc: "Pillow-soft golden balls dusted with sugar. 20 pieces.",
    longDesc:
      "Our signature puff puff — yeast-risen, deep-fried until golden, fluffy inside, lightly dusted with sugar. Best eaten warm.",
    price: 3500,
    unit: "per 20 pieces",
    tag: "Bites",
    img: imgPuff,
    gallery: [imgPuff, imgSolo, imgOffice, imgMega],
    ingredients: ["Flour", "Yeast", "Sugar", "Nutmeg"],
    serves: "4 – 6 people",
    prepTime: "30 – 45 minutes",
  },
  {
    id: "samosa",
    name: "Beef Samosa",
    shortDesc: "Crispy triangles stuffed with seasoned minced beef. 20 pieces.",
    longDesc:
      "Flaky pastry triangles hand-folded around spiced minced beef, onions and bell peppers. Fried to a deep golden crisp and served with tamarind chutney.",
    price: 8000,
    unit: "per 20 pieces",
    tag: "Bites",
    img: imgSamosa,
    gallery: [imgSamosa, imgSpring, imgMega, imgOffice],
    ingredients: ["Pastry", "Minced beef", "Onions", "Bell peppers", "Yaji spice"],
    serves: "6 – 8 people",
    prepTime: "45 – 60 minutes",
    hot: true,
  },
  {
    id: "spring",
    name: "Spring Rolls",
    shortDesc: "Hand-rolled with chicken & veg, fried golden. 20 pieces.",
    longDesc:
      "Crispy, shatter-light spring rolls filled with shredded chicken, cabbage and carrot. Served with sweet chili dipping sauce.",
    price: 8000,
    unit: "per 20 pieces",
    tag: "Bites",
    img: imgSpring,
    gallery: [imgSpring, imgSamosa, imgOffice, imgMega],
    ingredients: ["Chicken", "Cabbage", "Carrot", "Spring roll wrappers", "Ginger"],
    serves: "6 – 8 people",
    prepTime: "45 – 60 minutes",
  },
  {
    id: "gizzard",
    name: "Peppered Gizzard",
    shortDesc: "Tender gizzard in our signature scotch-bonnet pepper sauce.",
    longDesc:
      "Slow-simmered chicken gizzard tossed in a thick scotch-bonnet pepper sauce with onions and bell peppers. The Lagos classic — spicy, smoky, addictive.",
    price: 7500,
    unit: "per bowl",
    tag: "Grill",
    img: imgGizzard,
    gallery: [imgGizzard, imgSausage, imgMega, imgCouple],
    ingredients: ["Chicken gizzard", "Scotch bonnet", "Onions", "Bell peppers", "Stock cubes"],
    serves: "4 – 5 people",
    prepTime: "60 minutes",
    hot: true,
  },
  {
    id: "sausage",
    name: "Chicken Sausage Skewers",
    shortDesc: "Char-grilled chicken sausage with pepper & onion on bamboo skewers.",
    longDesc:
      "Premium chicken sausages threaded with onions and peppers, char-grilled over open flame for that smoky finish. Served with pepper sauce.",
    price: 6000,
    unit: "per 10 skewers",
    tag: "Grill",
    img: imgSausage,
    gallery: [imgSausage, imgGizzard, imgMega, imgCouple],
    ingredients: ["Chicken sausage", "Bell peppers", "Onions", "Suya rub"],
    serves: "4 – 6 people",
    prepTime: "45 minutes",
  },
];

const ITEMS_CACHE_KEY = "chophouse_items_cache_v2";
const CATS_KEY        = "chophouse_admin_cats_v1";
const ORDERS_KEY      = "chophouse_admin_orders_v1";

const ITEMS_KEY     = "chophouse_admin_items_v1";
const OVERRIDES_KEY = "chophouse_admin_overrides_v1";
const DELETED_KEY   = "chophouse_admin_deleted_v1";

const readJSON = <T>(k: string, fallback: T): T => {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(k);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

const writeJSON = (k: string, v: unknown) => {
  if (typeof window === "undefined") return;
  localStorage.setItem(k, JSON.stringify(v));
  window.dispatchEvent(new Event("chophouse:items-updated"));
};

export function getStoredItems(): Item[] {
  return readJSON<Item[]>(ITEMS_CACHE_KEY, ITEMS);
}

export function saveStoredItems(items: Item[]) {
  writeJSON(ITEMS_CACHE_KEY, items);
}

export function getStoredCategories(): string[] {
  return readJSON<string[]>(CATS_KEY, []);
}

export function saveStoredCategories(cats: string[]) {
  const oldCats = getStoredCategories();
  writeJSON(CATS_KEY, cats);
  cats.forEach(c => { if (!oldCats.includes(c)) saveCategoryToBackend(c); });
  oldCats.forEach(c => { if (!cats.includes(c)) deleteCategoryFromBackend(c); });
}

export function getItemOverrides(): Record<string, Partial<Item>> { return {}; }
export function saveItemOverride(id: string, patch: Partial<Item>) {
  const item = getAllItems().find(i => i.id === id);
  if (item) saveItemToBackend({ ...item, ...patch }).then(() => syncWithBackend());
}
export function clearItemOverride(_id: string) { syncWithBackend(); }

export function getDeletedIds(): string[] {
  return readJSON<string[]>(DELETED_KEY, []);
}
export function setDeletedIds(ids: string[]) {
  writeJSON(DELETED_KEY, ids);
}

export function getAllItems(): Item[] {
  return readJSON<Item[]>(ITEMS_CACHE_KEY, ITEMS);
}

export function getAllCategories(): string[] {
  const cats = new Set<string>(DEFAULT_CATEGORIES);
  getAllItems().forEach(i => cats.add(i.tag));
  getStoredCategories().forEach(c => cats.add(c));
  return Array.from(cats);
}

export const getItem = (id: string) => getAllItems().find(i => i.id === id);

export type OrderRecord = {
  id: string;
  createdAt: number;
  fulfillment: "delivery" | "pickup";
  name?: string;
  phone?: string;
  address?: string;
  note?: string;
  paid: boolean;
  subtotal: number;
  lines: { id: string; name: string; qty: number; price: number; total: number }[];
};

export function getOrders(): OrderRecord[] {
  return readJSON<OrderRecord[]>(ORDERS_KEY, []).sort((a, b) => b.createdAt - a.createdAt);
}

export function saveOrder(order: OrderRecord) {
  const all = readJSON<OrderRecord[]>(ORDERS_KEY, []);
  all.push(order);
  writeJSON(ORDERS_KEY, all);
  saveOrderToBackend(order);
}

export function deleteOrder(id: string) {
  writeJSON(ORDERS_KEY, readJSON<OrderRecord[]>(ORDERS_KEY, []).filter(o => o.id !== id));
  deleteOrderFromBackend(id);
}

export function clearOrders() {
  writeJSON(ORDERS_KEY, []);
  clearOrdersFromBackend();
}

export const API_BASE_URL = "http://localhost:8000/api";

const TOKEN_KEY = "chophouse_admin_token";

export function getAdminToken(): string | null {
  if (typeof window === "undefined") return null;
  return sessionStorage.getItem(TOKEN_KEY);
}

export function setAdminToken(token: string | null) {
  if (typeof window === "undefined") return;
  if (token) sessionStorage.setItem(TOKEN_KEY, token);
  else sessionStorage.removeItem(TOKEN_KEY);
}

function authHeaders(extra: Record<string, string> = {}): Record<string, string> {
  const token = getAdminToken();
  const headers: Record<string, string> = { "Content-Type": "application/json", ...extra };
  if (token) headers["Authorization"] = `Token ${token}`;
  return headers;
}

export const IMAGE_MAP: Record<string, string> = {
  mega: imgMega,
  puff: imgPuff,
  spring: imgSpring,
  samosa: imgSamosa,
  gizzard: imgGizzard,
  sausage: imgSausage,
  solo: imgSolo,
  couple: imgCouple,
  office: imgOffice,
  event: imgEvent,
};

function toDjangoItem(item: Item) {
  const getImgKey = (img: string) => {
    const match = Object.entries(IMAGE_MAP).find(([_, path]) => path === img);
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
    gallery: item.gallery.map(getImgKey),
    ingredients: item.ingredients,
    serves: item.serves,
    prep_time: item.prepTime,
    hot: !!item.hot,
    out_of_stock: !!item.outOfStock,
    is_custom: item.id.startsWith("custom-") ? true : !!item.isCustom,
  };
}

function toDjangoOrder(order: OrderRecord) {
  return {
    id: order.id,
    name: order.name || "",
    phone: order.phone || "",
    address: order.address || "",
    note: order.note || "",
    subtotal: order.subtotal,
    items: order.lines,
    paid: order.paid,
    status: "Pending",
    fulfillment: order.fulfillment,
  };
}

async function saveItemToBackend(item: Item) {
  try {
    const res = await fetch(`${API_BASE_URL}/items/${item.id}/`, {
      method: "PUT",
      headers: authHeaders(),
      body: JSON.stringify(toDjangoItem(item)),
    });
    if (res.status === 404) {
      await fetch(`${API_BASE_URL}/items/`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify(toDjangoItem(item)),
      });
    }
  } catch (e) {
    console.error("Error saving item to backend:", e);
  }
}

async function deleteItemFromBackend(id: string) {
  try {
    await fetch(`${API_BASE_URL}/items/${id}/`, {
      method: "DELETE",
      headers: authHeaders(),
    });
  } catch (e) {
    console.error("Error deleting item from backend:", e);
  }
}

async function saveCategoryToBackend(name: string) {
  try {
    await fetch(`${API_BASE_URL}/categories/`, {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify({ name, is_custom: true }),
    });
  } catch (e) {
    console.error("Error saving category to backend:", e);
  }
}

async function deleteCategoryFromBackend(name: string) {
  try {
    const res = await fetch(`${API_BASE_URL}/categories/`);
    if (res.ok) {
      const cats = await res.json();
      const cat = cats.find((c: any) => c.name === name);
      if (cat) {
        await fetch(`${API_BASE_URL}/categories/${cat.id}/`, {
          method: "DELETE",
          headers: authHeaders(),
        });
      }
    }
  } catch (e) {
    console.error("Error deleting category from backend:", e);
  }
}

async function saveOrderToBackend(order: OrderRecord) {
  try {
    await fetch(`${API_BASE_URL}/orders/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(toDjangoOrder(order)),
    });
  } catch (e) {
    console.error("Error saving order to backend:", e);
  }
}

async function deleteOrderFromBackend(id: string) {
  try {
    await fetch(`${API_BASE_URL}/orders/${id}/`, { method: "DELETE" });
  } catch (e) {
    console.error("Error deleting order from backend:", e);
  }
}

async function clearOrdersFromBackend() {
  try {
    await fetch(`${API_BASE_URL}/orders/clear_all/`, { method: "POST" });
  } catch (e) {
    console.error("Error clearing orders from backend:", e);
  }
}

export async function syncWithBackend() {
  if (typeof window === "undefined") return;
  try {
    const resCats = await fetch(`${API_BASE_URL}/categories/`);
    if (resCats.ok) {
      const dbCats = await resCats.json();
      const customCats = dbCats.filter((c: any) => c.is_custom).map((c: any) => c.name);
      localStorage.setItem(CATS_KEY, JSON.stringify(customCats));
    }

    const resItems = await fetch(`${API_BASE_URL}/items/`);
    if (resItems.ok) {
      const dbItems: any[] = await resItems.json();

      const allItems: Item[] = dbItems.map(i => ({
        id: i.id,
        name: i.name || "",
        shortDesc: i.short_desc || "",
        longDesc: i.long_desc || "",
        price: Number(i.price) || 0,
        unit: i.unit || "per pack",
        tag: i.tag || "Bites",
        img: IMAGE_MAP[i.img] ?? i.img ?? "",
        gallery: (i.gallery ?? []).map((g: string) => IMAGE_MAP[g] ?? g),
        ingredients: i.ingredients ?? [],
        serves: i.serves ?? "",
        prepTime: i.prep_time ?? "",
        hot: !!i.hot,
        outOfStock: !!i.out_of_stock,
        isCustom: !!i.is_custom,
      }));

      localStorage.setItem(ITEMS_CACHE_KEY, JSON.stringify(allItems));

      localStorage.removeItem(OVERRIDES_KEY);
      localStorage.removeItem(DELETED_KEY);
      localStorage.removeItem(ITEMS_KEY);
    }

    const resOrders = await fetch(`${API_BASE_URL}/orders/`);
    if (resOrders.ok) {
      const dbOrders = await resOrders.json();
      const orders = dbOrders.map((o: any) => ({
        id: o.id,
        createdAt: new Date(o.created_at).getTime(),
        fulfillment: o.fulfillment,
        name: o.name,
        phone: o.phone,
        address: o.address || undefined,
        note: o.note || undefined,
        paid: o.paid,
        subtotal: o.subtotal,
        lines: o.items,
      })).sort((a: any, b: any) => b.createdAt - a.createdAt);
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    }

    window.dispatchEvent(new Event("chophouse:items-updated"));
  } catch (e) {
    console.error("Backend sync failed — using cached data:", e);
  }
}

if (typeof window !== "undefined") {
  syncWithBackend();
}

