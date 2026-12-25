export function getWindowSize() {
  if (typeof window === 'undefined') {
    return { width: 1200, height: 800, isMobile: false, isTablet: false };
  }
  return {
    width: window.innerWidth,
    height: window.innerHeight,
    isMobile: window.innerWidth < 768,
    isTablet: window.innerWidth >= 768 && window.innerWidth < 1024,
  };
}
