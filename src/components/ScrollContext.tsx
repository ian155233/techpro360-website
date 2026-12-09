import { createContext, useContext } from 'react';
interface ScrollContextType {
  scrollY: number;
  targetScrollY: number;
  viewportHeight: number;
  scrollToOffset: (target: number) => void;
  scrollToSection: (index: number) => void;
}
export const ScrollContext = createContext<ScrollContextType>({
  scrollY: 0,
  targetScrollY: 0,
  viewportHeight: 0,
  scrollToOffset: () => undefined,
  scrollToSection: () => undefined
});
export const useScroll = () => useContext(ScrollContext);