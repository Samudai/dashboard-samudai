import { CircleProgressBar } from "./CircleProgressBar";

export const draw = (canvas, params = {}) => {
  if (!(canvas instanceof HTMLCanvasElement) || !params.value) return;
  CircleProgressBar.run(canvas, params);
};
