import { isFunction } from "./utils";


export function createResizer(fn) {
  const observer = new ResizeObserver(entries => {
    for(let entry of entries) {
      const width = entry.borderBoxSize[0].inlineSize;
      if(isFunction(fn)) {
        fn(width);
      }
    }
  })
  return observer;
}