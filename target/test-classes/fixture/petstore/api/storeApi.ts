import axios, { Axios, AxiosRequestConfig } from "axios";
import { Configuration } from "./configuration";
import { Order } from "../model/order";
import { ResponseWithHttpInfo } from "../model/models";
import { Stream } from "node:stream";
import { Buffer } from "node:buffer";

// @ts-ignore
const COLLECTION_FORMATS = {
  'csv': ',',
  'tsv': '   ',
  'ssv': ' ',
  'pipes': '|'
}

export class StoreApi {

  basePath = "https://petstore.swagger.io/v2";
  configuration: Configuration | undefined;
  signingBasePath: string | undefined;
  axiosClient: Axios;

  constructor(configuration?: Configuration) {
    this.axiosClient = axios.create();
    if (configuration) {
      this.configuration = configuration;
      this.basePath = configuration.basePath || this.basePath;
      this.signingBasePath = configuration.signingBasePath || this.basePath;
      configuration.interceptors?.request?.forEach((interceptor) => {
        this.axiosClient.interceptors.request.use(interceptor.onFulfilled, interceptor.onRejected);
      });
      configuration.interceptors?.response?.forEach((interceptor) => {
        this.axiosClient.interceptors.response.use(interceptor.onFulfilled, interceptor.onRejected);
      });
    }
  }


  public async deleteOrder(orderId: number): Promise<{}> {
    return this.deleteOrderWithHttpInfo(orderId)
      .then((response: any) => {
        if (response.status === 204) {
          return undefined;
        }
        return response.json || undefined;
    });
  }

  public async getInventory(): Promise<{ [key: string]: number; }> {
    return this.getInventoryWithHttpInfo()
      .then((response: any) => {
        if (response.status === 204) {
          return undefined;
        }
        return response.json || undefined;
    });
  }

  public async getOrderById(orderId: number): Promise<Order> {
    return this.getOrderByIdWithHttpInfo(orderId)
      .then((response: any) => {
        if (response.status === 204) {
          return undefined;
        }
        return response.json || undefined;
    });
  }

  public async placeOrder(body: Order): Promise<Order> {
    return this.placeOrderWithHttpInfo(body)
      .then((response: any) => {
        if (response.status === 204) {
          return undefined;
        }
        return response.json || undefined;
    });
  }

  public async deleteOrderWithHttpInfo(orderId: number): Promise<ResponseWithHttpInfo<{}>> {
    if (orderId === null || orderId === undefined) {
      throw new Error("Required parameter orderId was null or undefined when calling deleteOrder.");
    }

    const headers = { ...this.configuration?.headers };

    const httpHeaderAccepts: string[] = [
    ];
    const httpHeaderAcceptSelected: string | undefined = selectHeader(httpHeaderAccepts);
    if (httpHeaderAcceptSelected !== undefined) {
      headers["Accept"] = httpHeaderAcceptSelected;
    }
    let options: AxiosRequestConfig = {
      method: "DELETE",
      url: `${this.basePath}/store/order/${encodeURIComponent(String(orderId))}`,
      headers,
      ...(this.configuration?.timeoutMs ? { timeout: this.configuration?.timeoutMs } : {})
    };


    return await this.axiosClient.request(options).then((res) => {
      let json;
      try {
        json = res.data;
      } catch (e) {
        json = undefined;
      }
      return {
        status: res.status,
        body: res.data,
        json: json as {},
        headers: res.headers
      };
    }).catch((err: any) => {
      throw err;
    });
  }

  public async getInventoryWithHttpInfo(): Promise<ResponseWithHttpInfo<{ [key: string]: number; }>> {

    const headers = { ...this.configuration?.headers };

    if (this.configuration?.apiKeys && this.configuration?.apiKeys["api_key"]) {
      headers["api_key"] = this.configuration?.apiKeys["api_key"];
    }

    const httpHeaderAccepts: string[] = [
      "application/json"
    ];
    const httpHeaderAcceptSelected: string | undefined = selectHeader(httpHeaderAccepts);
    if (httpHeaderAcceptSelected !== undefined) {
      headers["Accept"] = httpHeaderAcceptSelected;
    }
    let options: AxiosRequestConfig = {
      method: "GET",
      url: `${this.basePath}/store/inventory`,
      headers,
      ...(this.configuration?.timeoutMs ? { timeout: this.configuration?.timeoutMs } : {})
    };


    return await this.axiosClient.request(options).then((res) => {
      let json;
      try {
        json = res.data;
      } catch (e) {
        json = undefined;
      }
      return {
        status: res.status,
        body: res.data,
        json: json as { [key: string]: number; },
        headers: res.headers
      };
    }).catch((err: any) => {
      throw err;
    });
  }

  public async getOrderByIdWithHttpInfo(orderId: number): Promise<ResponseWithHttpInfo<Order>> {
    if (orderId === null || orderId === undefined) {
      throw new Error("Required parameter orderId was null or undefined when calling getOrderById.");
    }

    const headers = { ...this.configuration?.headers };

    const httpHeaderAccepts: string[] = [
      "application/xml",
      "application/json"
    ];
    const httpHeaderAcceptSelected: string | undefined = selectHeader(httpHeaderAccepts);
    if (httpHeaderAcceptSelected !== undefined) {
      headers["Accept"] = httpHeaderAcceptSelected;
    }
    let options: AxiosRequestConfig = {
      method: "GET",
      url: `${this.basePath}/store/order/${encodeURIComponent(String(orderId))}`,
      headers,
      ...(this.configuration?.timeoutMs ? { timeout: this.configuration?.timeoutMs } : {})
    };


    return await this.axiosClient.request(options).then((res) => {
      let json;
      try {
        json = res.data;
      } catch (e) {
        json = undefined;
      }
      return {
        status: res.status,
        body: res.data,
        json: json as Order,
        headers: res.headers
      };
    }).catch((err: any) => {
      throw err;
    });
  }

  public async placeOrderWithHttpInfo(body: Order): Promise<ResponseWithHttpInfo<Order>> {
    if (body === null || body === undefined) {
      throw new Error("Required parameter body was null or undefined when calling placeOrder.");
    }

    const headers = { ...this.configuration?.headers };

    const httpHeaderAccepts: string[] = [
      "application/xml",
      "application/json"
    ];
    const httpHeaderAcceptSelected: string | undefined = selectHeader(httpHeaderAccepts);
    if (httpHeaderAcceptSelected !== undefined) {
      headers["Accept"] = httpHeaderAcceptSelected;
    }
    const consumes: string[] = [
      "*/*"
    ];

    const httpContentTypeSelected: string | undefined = selectHeader(consumes);
    if (httpContentTypeSelected !== undefined) {
      headers["Content-Type"] ??= httpContentTypeSelected;
    }
    let options: AxiosRequestConfig = {
      method: "POST",
      url: `${this.basePath}/store/order`,
      headers,
      data: body == null ?
        "" :
        (
          typeof body as unknown === 'string' ||
          body as unknown instanceof String ||
          body as unknown instanceof Buffer ||
          body as unknown instanceof Stream
        ) ?
          body :
          JSON.stringify(body),
      ...(this.configuration?.timeoutMs ? { timeout: this.configuration?.timeoutMs } : {})
    };


    return await this.axiosClient.request(options).then((res) => {
      let json;
      try {
        json = res.data;
      } catch (e) {
        json = undefined;
      }
      return {
        status: res.status,
        body: res.data,
        json: json as Order,
        headers: res.headers
      };
    }).catch((err: any) => {
      throw err;
    });
  }
}

function selectHeader(contentTypes: any) {
  if (contentTypes && contentTypes.length > 0) {
    return contentTypes[0];
  } else {
    return undefined;
  }
}
