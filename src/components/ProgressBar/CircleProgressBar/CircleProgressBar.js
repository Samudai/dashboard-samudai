import { getRadians } from './utils';
import { CircleProgressBarConfig } from './CircleProgressConfig';
import { CircleProgressBarLabel } from './CircleProgressBarLabel';

export class CircleProgressBar {
  constructor(canvas, params = {}) {
    this.canvas = canvas;
    this.params = params;
    this.value = params.value;
    this.duration = params.duration || 0;
    this.labelText = (params.label && params.label.toString()) || '';

    this.play = this.play.bind(this);
    this.stop = this.stop.bind(this);
    this.animate = this.animate.bind(this);

    this.init();
  }
  init() {
    this.ctx = this.canvas.getContext('2d');
    this.config = new CircleProgressBarConfig(this.canvas, this.params.styles);
    this.label = new CircleProgressBarLabel(this.ctx, this.labelText, this.config);

    this.setInitialState();
  }
  setInitialState() {
    let currentAngleRad = getRadians(-90);
    let endAngleRad = getRadians(360 * (this.value / 100)) + currentAngleRad;

    this.currentAngleRad = this.startAngleRad = currentAngleRad;
    this.endAngleRad = endAngleRad;
  }
  play() {
    this.isPlay = true;
    requestAnimationFrame(this.animate);
  }
  stop() {
    this.isPlay = false;
  }
  getPercentage() {
    let current = this.currentAngleRad + Math.abs(this.startAngleRad);    
    return +(this.value * (current / this.sumAngles)).toFixed(0);
  }
  calculate(timestamp) {
    let frame = timestamp - this.startTime || 16.6;
    let { startAngleRad, endAngleRad } = this;
    let sumAngles = Math.abs(startAngleRad) + Math.abs(endAngleRad);
    let step = sumAngles / (this.duration / frame);

    this.sumAngles = sumAngles;
    this.currentAngleRad = Math.min(this.currentAngleRad + step, this.endAngleRad);
  }
  animate(timestamp, ...args) {
    if (!this.isPlay) return;
    if (!this.startTime) this.startTime = timestamp;
    if (this.currentAngleRad >= this.endAngleRad) return;

    this.calculate(timestamp);
    this.draw(timestamp);
    this.startTime = timestamp;
    requestAnimationFrame(this.animate);
  }
  draw() {
    const {
      ctx,
      config: { styles, ...config },
    } = this;
    let radius = config.center - 6;

    ctx.clearRect(0, 0, config.width, config.height);

    ctx.save();
    // Back line
    ctx.lineWidth = styles.back.lineWidth;
    ctx.strokeStyle = styles.back.strokeStyle;
    ctx.lineCap = styles.back.lineCap;
    ctx.beginPath();
    ctx.arc(config.center, config.center, radius, 0, Math.PI * 2);
    ctx.stroke();

    // Value Line
    ctx.lineWidth = styles.progress.lineWidth;
    ctx.lineCap = styles.progress.lineCap;
    ctx.strokeStyle = styles.progress.strokeStyle;

    ctx.beginPath();
    ctx.arc(config.center, config.center, radius, this.startAngleRad, this.currentAngleRad);
    ctx.stroke();
    
    // Text
    this.label.drawText({
      percentage: this.getPercentage(),
    });

    ctx.restore();
  }
  static run(...args) {
    if (!(args[0] instanceof HTMLCanvasElement)) {
      return console.error('Not valid element');
    }
    const cpb = new CircleProgressBar(...args);
    cpb.play();
  }
}
