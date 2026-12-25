export const PrintsA = {
  id: 'print-alpha',
  name: 'SPECTRAL MONOGRAM',
  render(ctx, x, y, size = 60) {
    ctx.save();
    ctx.font = `bold ${size * 0.3}px -apple-system, sans-serif`;
    ctx.fillStyle = '#00e5ff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('N // V', x, y - 10);
    ctx.font = `${size * 0.14}px monospace`;
    ctx.fillStyle = '#ffffff';
    ctx.fillText('FREQ.04', x, y + 14);
    ctx.restore();
  }
};
