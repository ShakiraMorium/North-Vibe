export const PrintsD = {
  id: 'print-delta',
  name: 'ZERO HORIZON',
  render(ctx, x, y, size = 60) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, size * 0.25, 0, Math.PI * 2);
    ctx.strokeStyle = '#00e5ff';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - size * 0.35, y);
    ctx.lineTo(x + size * 0.35, y);
    ctx.stroke();
    ctx.restore();
  }
};
