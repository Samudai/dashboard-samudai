import { mediaTypes } from './types';

const regex = /(?<n1>\d+)?\s?(((?<less>\<)|(?<more>\>))(?<eq>=)?)\s?(?<n2>\d+)?/;

export function parseMedia(...args) {
  const breakpoints = [];

  for (let [expr, className] of Object.entries(args[0])) {
    let check = [];

    for (let media of expr.split('&&')) {
      let breakpointData = media.match(regex);
      if (breakpointData === null) continue;
      let groups = breakpointData.groups;
      let equal = groups.eq !== undefined;
      let inv = isNaN(groups.n1);
      let value = +(inv ? groups.n2 : groups.n1);
      let type = groups.less
        ? inv
          ? mediaTypes.less
          : mediaTypes.more
        : inv
        ? mediaTypes.more
        : mediaTypes.less;

      check.push({
        equal,
        value,
        type,
      });
    }
    if (check.length > 0) {
      breakpoints.push({
        className,
        check,
      });
    }
  }

  return breakpoints;
}
