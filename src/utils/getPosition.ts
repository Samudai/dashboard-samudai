export const getScrollPosition = () => {
  return {
    pageX: window.pageXOffset || document.documentElement.offsetLeft,
    pageY: window.pageYOffset || document.documentElement.offsetTop,
  };
};

export function getElementCoords<E extends HTMLElement>(el: E) {
  let coords = el.getBoundingClientRect();
  let { pageX, pageY } = getScrollPosition();

  let height = coords.height;
  let width = coords.width;
  let left = coords.left;
  let right = coords.right;
  let top = coords.top;
  let bottom = coords.bottom;
  let offsetLeft = pageX + left;
  let offsetTop = pageY + top;
  let scrollHeight = el.scrollHeight;

  return {
    height,
    width,
    left,
    right,
    top,
    bottom,
    offsetLeft,
    offsetTop,
    scrollHeight,
  };
};

export const parseSizeToPixels = (size?: string) => {
  if (!size || size === "") {
    return null;
  }
  
  let number = parseInt(size);
  if (size.includes("%")) {
    return window.innerHeight * (parseInt(size) / 100);
  }

  return number;
};
