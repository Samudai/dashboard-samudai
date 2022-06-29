import { mediaTypes } from './types';
import { isObject } from '../utils';
import { parseMedia } from './parseMedia';

function checkIsBreakpoint(breakpoint, width) {
  const { value, equal, type } = breakpoint;

  if(type === mediaTypes.less) {
    console.log(width )
    return equal ? width <= value : width < value;
  }
  if(type === mediaTypes.more) {
    return equal ? width >= value : width > value;
  }
}

export function getMediaClasses(mediabp, width) {
  if (!isObject(mediabp)) return '';
  const breakpoints = parseMedia(mediabp);
  const cls = [];
  for (let breakpoint of breakpoints) {
    let { className, check } = breakpoint;
    let isBreakpoint = true;
    for (let breakpoint of check) {
      if(!checkIsBreakpoint(breakpoint, width)) {
        isBreakpoint = false;
        break;
      }
    }
    if (isBreakpoint) {
      cls.push(className);
    }
  }
  return cls.length > 0 ? cls.join(' ') : null;
}
