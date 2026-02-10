import { create } from 'zustand';

interface HighlightedRankState {
  highlightedRank: number | null;
  setHighlightedRank: (rank: number | null) => void;
}

export const useHighlightedRankStore = create<HighlightedRankState>((set) => ({
  highlightedRank: null,
  setHighlightedRank: (highlightedRank) => set({ highlightedRank }),
}));
