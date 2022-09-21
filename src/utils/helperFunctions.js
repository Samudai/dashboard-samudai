export const throttleFunction = (func, wait = 1000) => {
  console.count("throttle");
  let timer = false;
  let lastArgs;
  return function (...args) {
    if (!timer) {
      func.apply(this, args);
      timer = true;
      setTimeout(() => {
        timer = false;
        if (lastArgs) {
          func.apply(this, lastArgs);
        }
      }, wait);
    } else {
      lastArgs = args;
    }
  };
};


export const debounceFunction = (func, delay = 10000) => {
  let inDebounce
  return function () {
    const context = this
    const args = arguments
    clearTimeout(inDebounce)
    inDebounce = setTimeout(() => func.apply(context, args), delay)
  }
}
