import { RawAxiosResponseHeaders, AxiosResponseHeaders } from "axios";
export * from './mapOfStringAndPet';
export * from './pet';

export interface ResponseWithHttpInfo<T> {
  status: number;
  body: any;
  json: T;
  headers: RawAxiosResponseHeaders | AxiosResponseHeaders;
};
