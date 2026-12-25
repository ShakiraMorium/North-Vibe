export const RackDetails = {
  drawStitching(ctx, x, y, width, height) {
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 4, y + 4, width - 8, height - 8);
    ctx.restore();
  },
  drawHardware(ctx, x, y) {
    ctx.save();
    ctx.fillStyle = '#c0c0cf';
    ctx.fillRect(x - 3, y - 6, 6, 12);
    ctx.restore();
  }
};
