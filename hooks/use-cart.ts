"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

export type CartItem = {
  productId: string
  slug?: string
  title: string
  price: number
  image?: string
  quantity: number
}

type CartState = {
  items: CartItem[]
  addItem: (item: CartItem) => void
  removeItem: (productId: string) => void
  updateQty: (productId: string, quantity: number) => void
  clear: () => void
  itemsCount: number
  total: number
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => {
        const existing = get().items.find((i) => i.productId === item.productId)
        if (existing) {
          set({
            items: get().items.map((i) =>
              i.productId === item.productId ? { ...i, quantity: i.quantity + item.quantity } : i,
            ),
          })
        } else {
          set({ items: [...get().items, item] })
        }
      },
      removeItem: (productId) => set({ items: get().items.filter((i) => i.productId !== productId) }),
      updateQty: (productId, quantity) =>
        set({
          items: get().items.map((i) => (i.productId === productId ? { ...i, quantity: Math.max(1, quantity) } : i)),
        }),
      clear: () => set({ items: [] }),
      get itemsCount() {
        return get().items.reduce((sum, it) => sum + it.quantity, 0)
      },
      get total() {
        return get().items.reduce((sum, it) => sum + it.price * it.quantity, 0)
      },
    }),
    { name: "cart" },
  ),
)
