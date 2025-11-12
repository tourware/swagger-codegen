import axios, { Axios, AxiosRequestConfig } from "axios";
import { Configuration } from "./configuration";
import { signRequest } from "./sigv4";
import { Pet } from "../model/pet";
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

export class PetApi {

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


  public async updatePetOperationWithLongId(body: Pet, apiKey?: string): Promise<{}> {
    return this.updatePetOperationWithLongIdWithHttpInfo(body, apiKey)
      .then((response: any) => {
        if (response.status === 204) {
          return undefined;
        }
        return response.json || undefined;
    });
  }

  public async updatePetOperationWithLongIdWithHttpInfo(body: Pet, apiKey?: string): Promise<ResponseWithHttpInfo<{}>> {
    if (body === null || body === undefined) {
      throw new Error("Required parameter body was null or undefined when calling updatePetOperationWithLongId.");
    }

    const headers = { ...this.configuration?.headers };

    if (this.configuration?.apiKeys && this.configuration?.apiKeys["api_key"]) {
      headers["api_key"] = this.configuration?.apiKeys["api_key"];
    }


    if (apiKey !== undefined && apiKey !== null) {
      headers["api_key"] = String(apiKey);
    }

    const httpHeaderAccepts: string[] = [
    ];
    const httpHeaderAcceptSelected: string | undefined = selectHeader(httpHeaderAccepts);
    if (httpHeaderAcceptSelected !== undefined) {
      headers["Accept"] = httpHeaderAcceptSelected;
    }
    const consumes: string[] = [
      "application/json"
    ];

    const httpContentTypeSelected: string | undefined = selectHeader(consumes);
    if (httpContentTypeSelected !== undefined) {
      headers["Content-Type"] ??= httpContentTypeSelected;
    }
    let options: AxiosRequestConfig = {
      method: "PUT",
      url: `${this.basePath}/pet`,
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

    if (this.configuration?.getAwsSigv4Credentials) {
      options = await signRequest(options, await this.configuration?.getAwsSigv4Credentials(), `${this.signingBasePath}/pet`);
    }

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
}

function selectHeader(contentTypes: any) {
  if (contentTypes && contentTypes.length > 0) {
    return contentTypes[0];
  } else {
    return undefined;
  }
}
