import { create } from "zustand";

export  const useMarketStore = create((set) => ({
  prices: {},
  prevPrices: {},
  isConnected: false,
    positions: [], 
  setPrice: (symbol, price) =>
    set((state) => ({
      prevPrices: {
        ...state.prevPrices,
        [symbol]: state.prices[symbol], 
      },
      prices: {
        ...state.prices,
        [symbol]: price,
      },
    })),
  setConnection: (status) =>
    set({
      isConnected: status,
    }),
}));