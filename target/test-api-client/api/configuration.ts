import { AxiosRequestConfig, AxiosResponse, InternalAxiosRequestConfig } from "axios";

export interface ConfigurationParameters {
  apiKeys?: {[ key: string ]: string};
  username?: string;
  password?: string;
  accessToken?: string | (() => Promise<string>);
  basePath?: string;
  signingBasePath?: string;
  withCredentials?: boolean;
  getAwsSigv4Credentials?: () => Promise<AwsSigV4Credentials>;
  signRequest?: (options: AxiosRequestConfig) => Promise<AxiosRequestConfig>;
  headers?: {[ key: string ]: string};
  timeoutMs?: number;
  interceptors?: InterceptorConfig;
}

export interface InterceptorConfig {
  request?: SingleInterceptorConfig<InternalAxiosRequestConfig>[];
  response?: SingleInterceptorConfig<AxiosResponse>[];
}

export interface SingleInterceptorConfig<T> {
  onFulfilled?: (param: T) => T | Promise<T>;
  onRejected?: (error: any) => any;
}

export interface AwsSigV4Credentials {
  accessKeyId: string;
  secretAccessKey: string;
  sessionToken: string;
  region?: string;
}

export class Configuration {
  apiKeys?: {[ key: string ]: string};
  username?: string;
  password?: string;
  accessToken?: string | (() => Promise<string>);
  basePath?: string;
  signingBasePath?: string;
  withCredentials?: boolean;
  getAwsSigv4Credentials?: () => Promise<AwsSigV4Credentials>;
  signRequest?: (options: AxiosRequestConfig) => Promise<AxiosRequestConfig>;
  headers?: {[ key: string ]: string};
  timeoutMs?: number;
  interceptors?: InterceptorConfig;

  constructor(configurationParameters: ConfigurationParameters = {}) {
    this.apiKeys = configurationParameters.apiKeys;
    this.username = configurationParameters.username;
    this.password = configurationParameters.password;
    this.accessToken = configurationParameters.accessToken;
    this.basePath = configurationParameters.basePath || "https://petstore.swagger.io/v2";
    this.signingBasePath = configurationParameters.signingBasePath || this.basePath;
    this.withCredentials = configurationParameters.withCredentials;
    this.getAwsSigv4Credentials = configurationParameters.getAwsSigv4Credentials;
    this.headers = configurationParameters.headers;
    this.signRequest = configurationParameters.signRequest;
    this.timeoutMs = configurationParameters.timeoutMs;
    this.interceptors = configurationParameters.interceptors;
  }
}
