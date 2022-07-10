import { isFunction } from "./utils";

type CreateResizerFn = (arg1?: number) => void;

export function createResizer(fn?: CreateResizerFn): ResizeObserver {
  const observer = new ResizeObserver(entries => {
    for(let entry of entries) {
      if(fn !== undefined) {
        const width = entry.borderBoxSize[0].inlineSize;
        fn(width);
      }
    }
  })
  return observer;
}