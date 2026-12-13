import { create } from "zustand";

const useMacBookStore = create((set) => ({
  color: "#2e2c2e",
  setColor: (color) => set({ color }),

  scale: 0.08,
  setScale: (scale) => set({ scale }),

  texture: '/videos/feature-1.mp4',
  setTexture: (texture) => set({texture}),

  ad: 0,
  setAd: (ad) => set({ ad }),

  reset: () => set({ color: "#2e2c2e", scale: 0.08, texture: '/videos/feature-1.mp4', ad: 0 }),
}));

export default useMacBookStore;
