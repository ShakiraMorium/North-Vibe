import { useState, useCallback } from 'react';

export function useStudio() {
  const [activeGarmentIndex, setActiveGarmentIndex] = useState(0);
  const [rotationAngle, setRotationAngle] = useState(0);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isInspecting, setIsInspecting] = useState(false);
  const [lightingMode, setLightingMode] = useState('studio'); // 'studio' | 'neon' | 'monochrome'

  const nextGarment = useCallback((totalItems) => {
    setActiveGarmentIndex((prev) => (prev + 1) % totalItems);
  }, []);

  const prevGarment = useCallback((totalItems) => {
    setActiveGarmentIndex((prev) => (prev - 1 + totalItems) % totalItems);
  }, []);

  const resetCamera = useCallback(() => {
    setRotationAngle(0);
    setZoomLevel(1);
  }, []);

  return {
    activeGarmentIndex,
    setActiveGarmentIndex,
    rotationAngle,
    setRotationAngle,
    zoomLevel,
    setZoomLevel,
    isInspecting,
    setIsInspecting,
    lightingMode,
    setLightingMode,
    nextGarment,
    prevGarment,
    resetCamera,
  };
}
