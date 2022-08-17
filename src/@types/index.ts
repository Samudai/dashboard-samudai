// React
export type ReactChildType =
  | React.ReactElement<any, string | React.JSXElementConstructor<any>>
  | React.ReactPortal;

// FNS
export type TypeOf<T extends object, K extends keyof T> = T[K];
