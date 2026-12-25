export const RackMath = {
  clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  },
  lerp(start, end, amt) {
    return (1 - amt) * start + amt * end;
  },
  degToRad(deg) {
    return (deg * Math.PI) / 180;
  },
  radToDeg(rad) {
    return (rad * 180) / Math.PI;
  },
  project3D(x, y, z, fov = 400, cx = 0, cy = 0) {
    const scale = fov / (fov + z);
    return {
      x: x * scale + cx,
      y: y * scale + cy,
      scale,
    };
  }
};
