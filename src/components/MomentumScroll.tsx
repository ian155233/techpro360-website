import React, { useEffect, useState, useRef, ReactNode } from 'react';
import { ScrollContext } from './ScrollContext';
import { Navbar } from './Navbar';
interface MomentumScrollProps {
  children: ReactNode;
}
export function MomentumScroll({ children }: MomentumScrollProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [scrollY, setScrollY] = useState(0);
  const targetScrollY = useRef(0);
  const currentScrollY = useRef(0);
  const [viewportHeight, setViewportHeight] = useState(0);
  const contentHeight = useRef(0);
  const requestRef = useRef<number>();
  useEffect(() => {
    setViewportHeight(window.innerHeight);
    const updateSize = () => {
      setViewportHeight(window.innerHeight);
      if (contentRef.current) {
        contentHeight.current =
        contentRef.current.getBoundingClientRect().height;
      }
    };
    // Initial size check
    setTimeout(updateSize, 100);
    window.addEventListener('resize', updateSize);
    // ResizeObserver to watch for content height changes (like images loading)
    let resizeObserver: ResizeObserver | null = null;
    if (contentRef.current) {
      resizeObserver = new ResizeObserver(updateSize);
      resizeObserver.observe(contentRef.current);
    }
    return () => {
      window.removeEventListener('resize', updateSize);
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
    };
  }, []);
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const maxScroll = Math.max(0, contentHeight.current - viewportHeight);
      // Adjust scroll speed multiplier if needed
      targetScrollY.current += e.deltaY;
      // Clamp target scroll
      targetScrollY.current = Math.max(
        0,
        Math.min(targetScrollY.current, maxScroll)
      );
    };
    // Touch support
    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };
    const handleTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      const touchY = e.touches[0].clientY;
      const deltaY = touchStartY - touchY;
      touchStartY = touchY;
      const maxScroll = Math.max(0, contentHeight.current - viewportHeight);
      targetScrollY.current += deltaY * 2; // Touch multiplier
      targetScrollY.current = Math.max(
        0,
        Math.min(targetScrollY.current, maxScroll)
      );
    };
    window.addEventListener('wheel', handleWheel, {
      passive: false
    });
    window.addEventListener('touchstart', handleTouchStart, {
      passive: false
    });
    window.addEventListener('touchmove', handleTouchMove, {
      passive: false
    });
    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [viewportHeight]);
  useEffect(() => {
    const lerp = (start: number, end: number, factor: number) => {
      return start + (end - start) * factor;
    };
    const update = () => {
      // Lerp factor - lower is smoother but slower
      currentScrollY.current = lerp(
        currentScrollY.current,
        targetScrollY.current,
        0.08
      );
      // Update state for context (throttled slightly by rAF)
      setScrollY(currentScrollY.current);
      if (contentRef.current) {
        contentRef.current.style.transform = `translate3d(0, -${currentScrollY.current}px, 0)`;
      }
      requestRef.current = requestAnimationFrame(update);
    };
    requestRef.current = requestAnimationFrame(update);
    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, []);

  const scrollToOffset = (offset: number) => {
    const maxScroll = Math.max(0, contentHeight.current - viewportHeight);
    targetScrollY.current = Math.max(0, Math.min(offset, maxScroll));
  };

  const scrollToSection = (index: number) => {
    scrollToOffset(index * viewportHeight);
  };

  return (
    <ScrollContext.Provider
      value={{
        scrollY,
        targetScrollY: targetScrollY.current,
        viewportHeight,
        scrollToOffset,
        scrollToSection
      }}>
      
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        {/* This div just provides a background if needed, but we set it on body */}
      </div>

      <Navbar />

      <div
        ref={contentRef}
        className="w-full will-change-transform"
        style={{
          backfaceVisibility: 'hidden'
        }}>
        
        {children}
      </div>
    </ScrollContext.Provider>);

}