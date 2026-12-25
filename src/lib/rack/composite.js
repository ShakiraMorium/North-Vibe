export const RackComposite = {
  renderScene(ctx, width, height, garments, activeIndex, time) {
    const railY = height * 0.28;
    const centerX = width / 2;

    // Draw Garments from outer to center
    garments.forEach((garment, idx) => {
      garment.update(time, activeIndex);
    });

    // Draw unselected first for proper depth
    garments.forEach((garment, idx) => {
      if (idx !== activeIndex) {
        garment.draw(ctx, centerX, railY, false);
      }
    });

    // Draw active selected garment on top
    if (garments[activeIndex]) {
      garments[activeIndex].draw(ctx, centerX, railY, true);
    }
  }
};
