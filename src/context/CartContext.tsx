"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Toast from "@/components/Toast";
import { products } from "@/data/products";

export type CartItem = {
  productId: string;
  quantity: number;
};

export const MAX_QTY = 10;

const STORAGE_KEY = "whatbytes-cart";
const productById = new Map(products.map((product) => [product.id, product]));

interface CartState {
  items: CartItem[];
  isHydrated: boolean;
}

type CartAction =
  | { type: "ADD"; productId: string; quantity: number }
  | { type: "REMOVE"; productId: string }
  | { type: "UPDATE_QTY"; productId: string; quantity: number }
  | { type: "CLEAR" }
  | { type: "HYDRATE"; items: CartItem[] };

interface CartContextValue extends CartState {
  addItem: (productId: string, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  showToast: (message: string) => void;
  totalItems: number;
  subtotal: number;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

function clampQuantity(quantity: number): number {
  const normalized = Number.isFinite(quantity) ? Math.floor(quantity) : 1;
  return Math.min(MAX_QTY, Math.max(1, normalized));
}

function parseStoredCart(value: string | null): CartItem[] {
  if (value === null) {
    return [];
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(value);
  } catch (error) {
    console.warn("Could not parse the saved cart; starting with an empty cart.", error);
    return [];
  }

  if (!Array.isArray(parsed)) {
    console.warn("The saved cart has an invalid shape; starting with an empty cart.");
    return [];
  }

  const quantities = new Map<string, number>();
  for (const entry of parsed) {
    if (
      typeof entry !== "object" ||
      entry === null ||
      !("productId" in entry) ||
      typeof entry.productId !== "string" ||
      !("quantity" in entry) ||
      typeof entry.quantity !== "number" ||
      !Number.isFinite(entry.quantity) ||
      !productById.has(entry.productId)
    ) {
      continue;
    }

    const quantity = clampQuantity(entry.quantity);
    quantities.set(
      entry.productId,
      clampQuantity((quantities.get(entry.productId) ?? 0) + quantity),
    );
  }

  return Array.from(quantities, ([productId, quantity]) => ({
    productId,
    quantity,
  }));
}

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD": {
      const currentItem = state.items.find(
        (item) => item.productId === action.productId,
      );
      if (currentItem) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.productId === action.productId
              ? {
                  ...item,
                  quantity: clampQuantity(
                    item.quantity + clampQuantity(action.quantity),
                  ),
                }
              : item,
          ),
        };
      }

      return {
        ...state,
        items: [
          ...state.items,
          {
            productId: action.productId,
            quantity: clampQuantity(action.quantity),
          },
        ],
      };
    }
    case "REMOVE":
      return {
        ...state,
        items: state.items.filter(
          (item) => item.productId !== action.productId,
        ),
      };
    case "UPDATE_QTY":
      return {
        ...state,
        items: state.items.map((item) =>
          item.productId === action.productId
            ? { ...item, quantity: clampQuantity(action.quantity) }
            : item,
        ),
      };
    case "CLEAR":
      return { ...state, items: [] };
    case "HYDRATE":
      return { items: action.items, isHydrated: true };
  }
}

const initialState: CartState = { items: [], isHydrated: false };

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  const [toast, setToast] = useState<{ id: number; message: string } | null>(
    null,
  );
  const toastSequence = useRef(0);

  const showToast = useCallback((message: string) => {
    toastSequence.current += 1;
    setToast({ id: toastSequence.current, message });
  }, []);

  const addItem = useCallback((productId: string, quantity = 1) => {
    const product = productById.get(productId);
    if (!product) {
      throw new Error(`Cannot add unknown product "${productId}" to the cart.`);
    }
    dispatch({ type: "ADD", productId, quantity });
    showToast(`${product.title} added to cart`);
  }, [showToast]);

  const removeItem = useCallback((productId: string) => {
    dispatch({ type: "REMOVE", productId });
    const product = productById.get(productId);
    if (product) {
      showToast(`${product.title} removed from cart`);
    }
  }, [showToast]);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    dispatch({ type: "UPDATE_QTY", productId, quantity });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: "CLEAR" });
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  useEffect(() => {
    let storedValue: string | null = null;
    try {
      storedValue = window.localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      console.error("Could not read the cart from localStorage.", error);
    }
    dispatch({ type: "HYDRATE", items: parseStoredCart(storedValue) });

    const handleStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY && event.key !== null) {
        return;
      }
      dispatch({ type: "HYDRATE", items: parseStoredCart(event.newValue) });
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  useEffect(() => {
    if (!state.isHydrated) {
      return;
    }

    try {
      const serialized = JSON.stringify(state.items);
      if (window.localStorage.getItem(STORAGE_KEY) !== serialized) {
        window.localStorage.setItem(STORAGE_KEY, serialized);
      }
    } catch (error) {
      console.error("Could not save the cart to localStorage.", error);
    }
  }, [state.isHydrated, state.items]);

  const value = useMemo(() => {
    const totalItems = state.items.reduce(
      (total, item) => total + item.quantity,
      0,
    );
    const subtotal = state.items.reduce(
      (total, item) =>
        total + (productById.get(item.productId)?.price ?? 0) * item.quantity,
      0,
    );

    return {
      ...state,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      showToast,
      totalItems,
      subtotal,
    };
  }, [state, addItem, removeItem, updateQuantity, clearCart, showToast]);

  return (
    <CartContext.Provider value={value}>
      {children}
      {toast && (
        <Toast
          message={toast.message}
          onDismiss={dismissToast}
          toastId={toast.id}
        />
      )}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider.");
  }
  return context;
}
