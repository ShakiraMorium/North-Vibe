export const PrintsC = {
  id: 'print-gamma',
  name: 'TACTICAL MATRIX',
  render(ctx, x, y, size = 60) {
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = 1;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(x + i * 8, y - 15);
      ctx.lineTo(x + i * 8, y + 15);
      ctx.stroke();
    }
    ctx.restore();
  }
};
