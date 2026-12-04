import { createContext, useContext } from "react";

export const SmoothScrollContext = createContext({
  scrollTo: () => {},
  stop: () => {},
  start: () => {},
  isSmooth: false,
});

export const useSmoothScroll = () => useContext(SmoothScrollContext);
