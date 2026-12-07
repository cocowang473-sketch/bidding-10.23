export type Locale = 'zh' | 'en';

export type NestedKey<T, P extends string = ''> = {
  [K in keyof T & string]: T[K] extends Record<string, unknown>
    ? NestedKey<T[K], `${P}${K}.`>
    : `${P}${K}`;
}[keyof T & string];
