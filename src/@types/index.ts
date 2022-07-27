export type ValueOf<T> = T[keyof T];
export type TypeOf<T extends object, K extends keyof T> = T[K];