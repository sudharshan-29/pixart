import { create } from "zustand";

// `ad` = index of the creative currently shown on the 3D hoarding
const useStore = create((set) => ({
  ad: 0,
  setAd: (ad) => set({ ad }),
}));

export default useStore;
