export type createResizerArg = (arg: { width: number, height: number }) => void;

export function createResizer(fn?: createResizerArg): ResizeObserver {
  const observer = new ResizeObserver(entries => {
    for(let entry of entries) {
      if(fn !== undefined) {
        let data = entry.borderBoxSize[0];
        fn({
          width: data.inlineSize,
          height: data.blockSize
        });
      }
    }
  })
  return observer;
}