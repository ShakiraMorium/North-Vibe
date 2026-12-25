export const RackGeometry = {
  createPolygon(points) {
    return points.map(([x, y]) => ({ x, y }));
  },
  rotatePoint(px, py, angleRad, cx = 0, cy = 0) {
    const cos = Math.cos(angleRad);
    const sin = Math.sin(angleRad);
    const dx = px - cx;
    const dy = py - cy;
    return {
      x: cos * dx - sin * dy + cx,
      y: sin * dx + cos * dy + cy,
    };
  }
};
