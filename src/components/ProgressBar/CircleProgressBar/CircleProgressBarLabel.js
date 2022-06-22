import { getLines } from './utils';

export class CircleProgressBarLabel {
  constructor(ctx, text, config) {
    this.ctx = ctx;
    this.text = text;
    this.config = config;
  }
  getPosition(posX, posY) {
    let x, y;

    if (typeof posX === 'string') {
      if (posX.includes('%')) {
        let p = parseFloat(posX) / 100;
        x = this.config.width * p;
      } else if (posX.includes('center')) {
        x = this.config.width * 0.5;
      } else {
        y = 0;
      }
    } else {
      x = parseFloat(posX) || 0;
    }

    if (typeof posY === 'string') {
      if (posY.includes('%')) {
        let p = parseFloat(posY) / 100;
        y = this.config.height * p;
      } else if (posX.includes('center')) {
        y = this.config.height * 0.5;
      } else {
        y = 0;
      }
    } else {
      y = parseFloat(posY) || 0;
    }

    return { x, y };
  }
  replaceText({ percentage }) {
    return this.text.replaceAll(/\#\w+/g, percentage || 0);
  }
  drawText(data = {}) {
    const { ctx, config } = this;
    const styles = config.styles.text;
    const { x, y } = this.getPosition(styles.x, styles.y);

    ctx.save();
    ctx.font = styles.font;
    ctx.fillStyle = styles.color;
    ctx.textAlign = styles.align;
    ctx.textBaseline = styles.baseline;

    let text = this.replaceText(data);
    let { lines, lineHeight } = getLines(ctx, text, styles.maxWidth);
    let height = ((lineHeight / 2) * lines.length) / 2;
    let offset = 0;

    for (let line of lines) {
      let posX = x;
      let posY = y;

      if (styles.y === 'center') {
        posY = y + offset - height;
      }

      ctx.fillText(line, posX, posY);

      offset += lineHeight;
    }

    ctx.restore();
  }
}
