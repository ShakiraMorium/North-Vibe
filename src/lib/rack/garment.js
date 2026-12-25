import { RackShapes } from './shapes.js';
import { RackDesigns } from './designs.js';
import { RackTextures } from './textures.js';
import { RackDetails } from './details.js';

export class RackGarment {
  constructor(item, index, total) {
    this.item = item;
    this.index = index;
    this.total = total;
    this.x = 0;
    this.y = 0;
    this.targetX = 0;
    this.swayAngle = 0;
    this.swaySpeed = 0.002 + Math.random() * 0.002;
    this.print = RackDesigns.getPrint(item.printId);
  }

  update(time, activeIndex) {
    const isSelected = this.index === activeIndex;
    const distance = this.index - activeIndex;
    
    this.targetX = distance * 130;
    this.x += (this.targetX - this.x) * 0.12;

    this.swayAngle = Math.sin(time * this.swaySpeed + this.index) * (isSelected ? 0.08 : 0.03);
  }

  draw(ctx, centerX, railY, isSelected) {
    const posX = centerX + this.x;
    const posY = railY + 20;
    const width = 110;
    const height = 170;

    ctx.save();
    ctx.translate(posX, posY);
    ctx.rotate(this.swayAngle);

    // Hanger
    RackShapes.drawHanger(ctx, 0, 0, 110, 30);

    // Garment Silhouette
    ctx.beginPath();
    ctx.moveTo(-width / 2, 25);
    ctx.lineTo(-width * 0.65, 80); // Sleeve left
    ctx.lineTo(-width * 0.45, 90);
    ctx.lineTo(-width * 0.4, height); // Waist left
    ctx.lineTo(width * 0.4, height);  // Waist right
    ctx.lineTo(width * 0.45, 90);
    ctx.lineTo(width * 0.65, 80);  // Sleeve right
    ctx.lineTo(width / 2, 25);
    ctx.closePath();

    // Body Fill
    ctx.fillStyle = isSelected ? '#15151c' : '#0e0e12';
    ctx.fill();

    // Outer border
    ctx.strokeStyle = isSelected ? '#00e5ff' : 'rgba(255, 255, 255, 0.12)';
    ctx.lineWidth = isSelected ? 2 : 1;
    ctx.stroke();

    // Texture
    RackTextures.applyFabricTexture(ctx, -width / 2, 25, width, height - 25);

    // Stitching & Details
    RackDetails.drawStitching(ctx, -width * 0.35, 35, width * 0.7, height - 45);

    // Graphic Print
    if (this.print) {
      this.print.render(ctx, 0, 85, 55);
    }

    ctx.restore();
  }
}
