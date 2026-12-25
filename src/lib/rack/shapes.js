export const RackShapes = {
  drawHanger(ctx, x, y, width = 140, hookHeight = 35) {
    ctx.save();
    ctx.strokeStyle = '#c0c0cf';
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Hook
    ctx.beginPath();
    ctx.arc(x, y - hookHeight + 12, 10, Math.PI * 0.2, Math.PI * 1.8, false);
    ctx.stroke();

    // Shoulder triangle
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - width / 2, y + 25);
    ctx.lineTo(x + width / 2, y + 25);
    ctx.closePath();
    ctx.stroke();

    ctx.restore();
  },

  drawRail(ctx, width, y) {
    ctx.save();
    // Shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
    ctx.fillRect(0, y + 4, width, 6);

    // Chrome Rail
    const gradient = ctx.createLinearGradient(0, y - 4, 0, y + 4);
    gradient.addColorStop(0, '#555566');
    gradient.addColorStop(0.5, '#ffffff');
    gradient.addColorStop(1, '#222230');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, y - 4, width, 8);
    ctx.restore();
  }
};
