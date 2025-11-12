import { RawAxiosResponseHeaders, AxiosResponseHeaders } from "axios";
export * from './apiResponse';
export * from './body';
export * from './body1';
export * from './catFood';
export * from './category';
export * from './dogFood';
export * from './food';
export * from './order';
export * from './pet';
export * from './tag';
export * from './user';

export interface ResponseWithHttpInfo<T> {
  status: number;
  body: any;
  json: T;
  headers: RawAxiosResponseHeaders | AxiosResponseHeaders;
};
