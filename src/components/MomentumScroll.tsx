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
  const [totalHeight, setTotalHeight] = useState(0);
  const contentHeight = useRef(0);
  const requestRef = useRef<number>();

  useEffect(() => {
    setViewportHeight(window.innerHeight);
    const updateSize = () => {
      setViewportHeight(window.innerHeight);
      if (contentRef.current) {
        const height = contentRef.current.getBoundingClientRect().height;
        contentHeight.current = height;
        setTotalHeight(height);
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
    const handleNativeScroll = () => {
      targetScrollY.current = window.scrollY;
    };
    window.addEventListener('scroll', handleNativeScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleNativeScroll);
    };
  }, []);

  useEffect(() => {
    const lerp = (start: number, end: number, factor: number) => {
      return start + (end - start) * factor;
    };
    const update = () => {
      // Lerp factor - lower is smoother but slower
      currentScrollY.current = lerp(
        currentScrollY.current,
        targetScrollY.current,
        0.1
      );
      if (Math.abs(targetScrollY.current - currentScrollY.current) < 0.1) {
        currentScrollY.current = targetScrollY.current;
      }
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
    const clamped = Math.max(0, Math.min(offset, maxScroll));
    window.scrollTo({ top: clamped, behavior: 'smooth' });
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
      
      {/* Spacer so native browser scrollbar matches exact content height */}
      <div style={{ height: totalHeight ? `${totalHeight}px` : '100vh' }} aria-hidden="true" />

      <Navbar />

      <div
        ref={contentRef}
        className="fixed top-0 left-0 right-0 w-full will-change-transform"
        style={{
          backfaceVisibility: 'hidden'
        }}>
        
        {children}
      </div>
    </ScrollContext.Provider>);

}