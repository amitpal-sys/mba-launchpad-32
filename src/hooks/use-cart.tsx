import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
};

type CartContextValue = {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
};

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEYS = ["cartItems", "cart", "cart-items"] as const;

type StorageShape = "array" | "object";

const safeNumber = (value: unknown, fallback: number) => {
  const parsed = typeof value === "number" ? value : Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const normalizeCartItem = (item: unknown): CartItem | null => {
  if (!item || typeof item !== "object") {
    return null;
  }

  const record = item as Record<string, unknown>;
  const rawId = record.id ?? record.productId ?? record.sku ?? record.slug ?? "";
  const rawName = record.name ?? record.title ?? "";
  const id = String(rawId || rawName || "").trim();
  const name = String(rawName || rawId || "").trim();

  if (!id && !name) {
    return null;
  }

  const price = safeNumber(record.price ?? record.amount ?? record.cost ?? record.value, NaN);
  if (!Number.isFinite(price)) {
    return null;
  }

  const quantity = Math.max(1, safeNumber(record.quantity ?? record.qty ?? record.count, 1));
  const image =
    typeof record.image === "string"
      ? record.image
      : typeof record.img === "string"
      ? record.img
      : typeof record.imageUrl === "string"
      ? record.imageUrl
      : typeof record.thumbnail === "string"
      ? record.thumbnail
      : undefined;

  return {
    id: id || name,
    name: name || "Item",
    price,
    quantity,
    image,
  };
};

const extractItems = (payload: unknown): CartItem[] => {
  const list = Array.isArray(payload)
    ? payload
    : payload && typeof payload === "object"
    ? (payload as Record<string, unknown>).items
    : [];

  if (!Array.isArray(list)) {
    return [];
  }

  return list.map(normalizeCartItem).filter((item): item is CartItem => Boolean(item));
};

const readCartFromStorage = () => {
  if (typeof window === "undefined") {
    return { items: [] as CartItem[], storageKey: STORAGE_KEYS[0], storageShape: "array" as StorageShape };
  }

  let fallbackKey: (typeof STORAGE_KEYS)[number] | null = null;
  let fallbackShape: StorageShape = "array";
  let fallbackItems: CartItem[] = [];

  for (const key of STORAGE_KEYS) {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      continue;
    }

    try {
      const parsed = JSON.parse(raw) as unknown;
      const items = extractItems(parsed);
      const storageShape: StorageShape = Array.isArray(parsed)
        ? "array"
        : parsed && typeof parsed === "object" && Array.isArray((parsed as Record<string, unknown>).items)
        ? "object"
        : "array";

      if (items.length > 0) {
        return { items, storageKey: key, storageShape };
      }

      if (!fallbackKey) {
        fallbackKey = key;
        fallbackShape = storageShape;
        fallbackItems = items;
      }
    } catch {
      // Ignore invalid JSON and keep looking.
    }
  }

  if (fallbackKey) {
    return { items: fallbackItems, storageKey: fallbackKey, storageShape: fallbackShape };
  }

  return { items: [] as CartItem[], storageKey: STORAGE_KEYS[0], storageShape: "array" as StorageShape };
};

const persistCartToStorage = (items: CartItem[], storageKey: string, storageShape: StorageShape) => {
  if (typeof window === "undefined") {
    return;
  }

  const payload = storageShape === "object" ? { items } : items;
  window.localStorage.setItem(storageKey, JSON.stringify(payload));
};

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const { items: initialItems, storageKey, storageShape } = readCartFromStorage();
  const [items, setItems] = useState<CartItem[]>(initialItems);
  const storageKeyRef = useRef(storageKey);
  const storageShapeRef = useRef<StorageShape>(storageShape);

  const persist = useCallback(
    (updater: CartItem[] | ((current: CartItem[]) => CartItem[])) => {
      setItems((current) => {
        const nextItems = typeof updater === "function" ? updater(current) : updater;
        persistCartToStorage(nextItems, storageKeyRef.current, storageShapeRef.current);
        return nextItems;
      });
    },
    []
  );

  const addItem = useCallback(
    (item: Omit<CartItem, "quantity">, quantity = 1) => {
      const safeQuantity = Math.max(1, Math.floor(quantity));
      persist((prevItems) => {
        const existing = prevItems.find((entry) => entry.id === item.id);
        if (existing) {
          return prevItems.map((entry) =>
            entry.id === item.id
              ? { ...entry, quantity: entry.quantity + safeQuantity }
              : entry
          );
        }
        return [...prevItems, { ...item, quantity: safeQuantity }];
      });
    },
    [persist]
  );

  const updateQuantity = useCallback(
    (id: string, quantity: number) => {
      const safeQuantity = Math.max(0, Math.floor(quantity));
      if (safeQuantity === 0) {
        persist((prevItems) => prevItems.filter((item) => item.id !== id));
        return;
      }

      persist((prevItems) =>
        prevItems.map((item) =>
          item.id === id ? { ...item, quantity: safeQuantity } : item
        )
      );
    },
    [persist]
  );

  const removeItem = useCallback(
    (id: string) => {
      persist((prevItems) => prevItems.filter((item) => item.id !== id));
    },
    [persist]
  );

  const clearCart = useCallback(() => {
    persist([]);
  }, [persist]);

  const totals = useMemo(() => {
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    return { totalItems, totalPrice };
  }, [items]);

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (!event.key) {
        return;
      }

      if (!STORAGE_KEYS.includes(event.key as (typeof STORAGE_KEYS)[number])) {
        return;
      }

      const { items: nextItems, storageKey: nextKey, storageShape: nextShape } =
        readCartFromStorage();
      storageKeyRef.current = nextKey;
      storageShapeRef.current = nextShape;
      setItems(nextItems);
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const value = useMemo(
    () => ({
      items,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      totalItems: totals.totalItems,
      totalPrice: totals.totalPrice,
    }),
    [items, addItem, updateQuantity, removeItem, clearCart, totals.totalItems, totals.totalPrice]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
