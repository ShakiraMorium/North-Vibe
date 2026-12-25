export const RackLayout = {
  calculatePositions(itemsCount, width) {
    const spacing = Math.min(120, width / (itemsCount + 1));
    return Array.from({ length: itemsCount }, (_, i) => ({
      index: i,
      x: (i - itemsCount / 2) * spacing,
    }));
  }
};
