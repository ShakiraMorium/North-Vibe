export const RackTextures = {
  applyFabricTexture(ctx, x, y, width, height, patternType = 'ripstop') {
    ctx.save();
    ctx.fillStyle = patternType === 'ripstop' ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.05)';
    const step = 8;
    for (let px = x; px < x + width; px += step) {
      ctx.fillRect(px, y, 1, height);
    }
    for (let py = y; py < y + height; py += step) {
      ctx.fillRect(x, py, width, 1);
    }
    ctx.restore();
  }
};
