export const PrintsB = {
  id: 'print-beta',
  name: 'CYBERNETIC CO-ORDINATES',
  render(ctx, x, y, size = 60) {
    ctx.save();
    ctx.strokeStyle = '#ff2a5f';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x - size * 0.4, y - size * 0.25, size * 0.8, size * 0.5);
    ctx.font = `${size * 0.12}px monospace`;
    ctx.fillStyle = '#ff2a5f';
    ctx.textAlign = 'center';
    ctx.fillText('64.1466° N', x, y - 2);
    ctx.fillText('21.9426° W', x, y + 12);
    ctx.restore();
  }
};
