import { create } from "zustand";
import { persist } from "zustand/middleware";

type ActiveRestaurantState = {
  activeRestaurantId: string | null;
  setActiveRestaurantId: (id: string) => void;
  clearActiveRestaurant: () => void;
};

export const useActiveRestaurantStore = create<ActiveRestaurantState>()(
  persist(
    (set) => ({
      activeRestaurantId: null,
      setActiveRestaurantId: (id) => set({ activeRestaurantId: id }),
      clearActiveRestaurant: () => set({ activeRestaurantId: null }),
    }),
    {
      name: "bhojya-active-restaurant",
      // Only save the data, not the functions.
      partialize: (state) => ({ activeRestaurantId: state.activeRestaurantId }),
    },
  ),
);
