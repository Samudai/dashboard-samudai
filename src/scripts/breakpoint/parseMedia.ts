import {
  MediaOperators,
  ParseMediaObject,
  ParseMediaBreakPoint,
  ParseMediaCheckRule,
} from './types';

const regex = /(?<n1>\d+)?\s?(((?<less>\<)|(?<more>\>))(?<eq>=)?)\s?(?<n2>\d+)?/;

export function parseMedia(mediaQueries: ParseMediaObject) {
  const breakpoints: ParseMediaBreakPoint[] = [];

  for (let [expr, className] of Object.entries(mediaQueries)) {
    let check: ParseMediaCheckRule[] = [];

    for (let media of expr.split('&&')) {
      let breakpointData = media.match(regex);
      if (breakpointData === null) continue;
      let groups = breakpointData.groups;
      if (groups) {
        let equal = groups.eq !== undefined;
        let inv = isNaN(parseFloat(groups.n1));
        let value = +(inv ? groups.n2 : groups.n1);
        let type = groups.less
          ? inv
            ? MediaOperators.LESS
            : MediaOperators.MORE
          : inv
          ? MediaOperators.MORE
          : MediaOperators.LESS;

        check.push({
          equal,
          value,
          type,
        });
      }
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
