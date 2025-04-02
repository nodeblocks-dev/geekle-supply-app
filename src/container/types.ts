export interface ResultRender<T> {
  type: 'render';
  data: T;
}

export interface ResultRedirect {
  type: 'redirect';
  url: string;
}

export type PageResult<T> = ResultRender<T> | ResultRedirect;
