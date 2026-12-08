import { create } from "zustand";

type Preferences = {
  compact: boolean;
  setCompact: (compact: boolean) => void;
};

export const usePreferences = create<Preferences>((set) => ({
  compact: false,
  setCompact: (compact) => set({ compact }),
}));
