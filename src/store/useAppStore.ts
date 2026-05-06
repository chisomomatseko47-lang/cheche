'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import type { CartItem } from '@/types'

interface AppState {
  favoriteVehicleIds: string[]
  compareVehicleIds: string[]
  cartItems: CartItem[]
  toggleFavorite: (vehicleId: string) => void
  toggleCompare: (vehicleId: string) => void
  addCartItem: (item: CartItem) => void
  updateCartItemQty: (productId: string, quantity: number) => void
  removeCartItem: (productId: string) => void
  clearCart: () => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      favoriteVehicleIds: [],
      compareVehicleIds: [],
      cartItems: [],
      toggleFavorite: (vehicleId) =>
        set((state) => ({
          favoriteVehicleIds: state.favoriteVehicleIds.includes(vehicleId)
            ? state.favoriteVehicleIds.filter((id) => id !== vehicleId)
            : [...state.favoriteVehicleIds, vehicleId],
        })),
      toggleCompare: (vehicleId) =>
        set((state) => {
          const exists = state.compareVehicleIds.includes(vehicleId)
          if (exists) {
            return { compareVehicleIds: state.compareVehicleIds.filter((id) => id !== vehicleId) }
          }
          if (state.compareVehicleIds.length >= 3) return state
          return { compareVehicleIds: [...state.compareVehicleIds, vehicleId] }
        }),
      addCartItem: (item) =>
        set((state) => {
          const current = state.cartItems.find((cart) => cart.productId === item.productId)
          if (!current) return { cartItems: [...state.cartItems, item] }
          return {
            cartItems: state.cartItems.map((cart) =>
              cart.productId === item.productId
                ? { ...cart, quantity: cart.quantity + item.quantity }
                : cart
            ),
          }
        }),
      updateCartItemQty: (productId, quantity) =>
        set((state) => ({
          cartItems: state.cartItems.map((item) =>
            item.productId === productId ? { ...item, quantity: Math.max(1, quantity) } : item
          ),
        })),
      removeCartItem: (productId) =>
        set((state) => ({
          cartItems: state.cartItems.filter((item) => item.productId !== productId),
        })),
      clearCart: () => set({ cartItems: [] }),
    }),
    { name: 'chiseche-app-store' }
  )
)
