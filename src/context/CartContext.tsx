"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import type { ReactNode } from "react";

export type CartItem = {
  id: string;
  title: string;
  price: number;
  currency: string;
  image: string | null;
  quantity: number;
};

type AddToCartInput = Omit<CartItem, "quantity">;

type CartContextType = {
  items: CartItem[];
  totalQuantity: number;
  totalPrice: number;
  addToCart: (product: AddToCartInput, quantity?: number) => void;
  increaseQuantity: (productId: string) => void;
  decreaseQuantity: (productId: string) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

const STORAGE_KEY = "pooshatak-cart";

type CartProviderProps = {
  children: ReactNode;
};

export function CartProvider({ children }: CartProviderProps) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  // دریافت سبد خرید ذخیره‌شده
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(STORAGE_KEY);

      if (savedCart) {
        const parsedCart = JSON.parse(savedCart);

        if (Array.isArray(parsedCart)) {
          setItems(parsedCart);
        }
      }
    } catch (error) {
      console.error("خطا در دریافت سبد خرید:", error);
    } finally {
      setIsInitialized(true);
    }
  }, []);

  // ذخیره تغییرات سبد خرید
  useEffect(() => {
    if (!isInitialized) return;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      console.error("خطا در ذخیره سبد خرید:", error);
    }
  }, [items, isInitialized]);

  // افزودن محصول
  const addToCart = useCallback(
    (product: AddToCartInput, quantity = 1) => {
      const safeQuantity = Math.max(1, Math.floor(quantity));

      setItems((currentItems) => {
        const existingItem = currentItems.find(
          (item) => item.id === product.id,
        );

        if (existingItem) {
          return currentItems.map((item) =>
            item.id === product.id
              ? {
                  ...item,
                  ...product,
                  quantity: item.quantity + safeQuantity,
                }
              : item,
          );
        }

        return [
          ...currentItems,
          {
            ...product,
            quantity: safeQuantity,
          },
        ];
      });
    },
    [],
  );

  // افزایش تعداد محصول
  const increaseQuantity = useCallback((productId: string) => {
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      ),
    );
  }, []);

  // کاهش تعداد محصول
  const decreaseQuantity = useCallback((productId: string) => {
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === productId
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item,
      ),
    );
  }, []);

  // حذف محصول
  const removeFromCart = useCallback((productId: string) => {
    setItems((currentItems) =>
      currentItems.filter((item) => item.id !== productId),
    );
  }, []);

  // خالی کردن سبد خرید
  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalQuantity = useMemo(
    () => items.reduce((total, item) => total + item.quantity, 0),
    [items],
  );

  const totalPrice = useMemo(
    () =>
      items.reduce(
        (total, item) => total + item.price * item.quantity,
        0,
      ),
    [items],
  );

  const value = useMemo(
    () => ({
      items,
      totalQuantity,
      totalPrice,
      addToCart,
      increaseQuantity,
      decreaseQuantity,
      removeFromCart,
      clearCart,
    }),
    [
      items,
      totalQuantity,
      totalPrice,
      addToCart,
      increaseQuantity,
      decreaseQuantity,
      removeFromCart,
      clearCart,
    ],
  );

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

// هوک استفاده از سبد خرید
export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCart باید داخل CartProvider استفاده شود.",
    );
  }

  return context;
}