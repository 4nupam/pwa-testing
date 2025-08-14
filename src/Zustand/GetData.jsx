// useDataStore.js
import { create } from "zustand";
import { supabase } from "../supabaseClient";
import { saveData, loadData } from "../cache";

const useDataStore = create((set, get) => ({
  data: [],
  isOffline: !navigator.onLine,
  cart: [],

  // setters
  setData: (newData) => set({ data: newData }),
  setOffline: (status) => set({ isOffline: status }),

  // fetch data from cache + Supabase
  fetchData: async () => {
    const cached = await loadData("menu");
    if (cached?.length) set({ data: cached });

    if (navigator.onLine) {
      const { data, error } = await supabase.from("menu").select("*");
      if (!error && data) {
        set({ data });
        await saveData("menu", data);
      }
    }
  },

  // CART: Add item (detect duplicates)
  addToCart: (product) => {
    const cart = [...get().cart];
    const index = cart.findIndex((item) => item.id === product.id);

    if (index !== -1) {
      // Item exists → increase quantity
      cart[index].quantity += 1;
    } else {
      // New item → add with quantity 1
      cart.push({ ...product, quantity: 1 });
    }

    set({ cart });
    saveData("cart", cart);
  },

  // CART: Remove item completely
  removeFromCart: (id) => {
    const cart = get().cart.filter((item) => item.id !== id);
    set({ cart });
    saveData("cart", cart);
  },

  // CART: Decrease quantity or remove if qty=1
  decreaseQuantity: (id) => {
    const cart = [...get().cart];
    const index = cart.findIndex((item) => item.id === id);

    if (index !== -1) {
      if (cart[index].quantity > 1) {
        cart[index].quantity -= 1;
      } else {
        cart.splice(index, 1);
      }
    }

    set({ cart });
    saveData("cart", cart);
  },

  // CART: Clear all
  clearCart: () => {
    set({ cart: [] });
    saveData("cart", []);
  },

  // Load cart from cache
  loadCart: async () => {
    const savedCart = await loadData("cart");
    if (savedCart) set({ cart: savedCart });
  },

  // handle online event
  handleOnline: async () => {
    set({ isOffline: false });

    const pending = (await loadData("pending_changes")) || [];
    for (const item of pending) {
      await supabase.from("menu").insert(item);
    }
    await saveData("pending_changes", []);

    await get().fetchData();
  },

  // handle offline event
  handleOffline: () => {
    set({ isOffline: true });
  },

  // init store (attach listeners)
  init: () => {
    const { fetchData, handleOnline, handleOffline, loadCart } = get();

    fetchData();
    loadCart();

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  },
}));

export default useDataStore;
