import axios, { Axios, AxiosRequestConfig } from "axios";
import { Configuration } from "./configuration";
import { ApiResponse } from "../model/apiResponse";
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


  public async addPet(body: Pet): Promise<{}> {
    return this.addPetWithHttpInfo(body)
      .then((response: any) => {
        if (response.status === 204) {
          return undefined;
        }
        return response.json || undefined;
    });
  }

  public async deletePet(petId: number, apiKey?: string): Promise<{}> {
    return this.deletePetWithHttpInfo(petId, apiKey)
      .then((response: any) => {
        if (response.status === 204) {
          return undefined;
        }
        return response.json || undefined;
    });
  }

  public async findPetsByName(name: string): Promise<Pet[]> {
    return this.findPetsByNameWithHttpInfo(name)
      .then((response: any) => {
        if (response.status === 204) {
          return undefined;
        }
        return response.json || undefined;
    });
  }

  public async findPetsByStatus(status: string[]): Promise<Pet[]> {
    return this.findPetsByStatusWithHttpInfo(status)
      .then((response: any) => {
        if (response.status === 204) {
          return undefined;
        }
        return response.json || undefined;
    });
  }

  public async findPetsByTags(tags: string[]): Promise<Pet[]> {
    return this.findPetsByTagsWithHttpInfo(tags)
      .then((response: any) => {
        if (response.status === 204) {
          return undefined;
        }
        return response.json || undefined;
    });
  }

  public async getPetById(petId: number): Promise<Pet> {
    return this.getPetByIdWithHttpInfo(petId)
      .then((response: any) => {
        if (response.status === 204) {
          return undefined;
        }
        return response.json || undefined;
    });
  }

  public async updatePet(body: Pet): Promise<{}> {
    return this.updatePetWithHttpInfo(body)
      .then((response: any) => {
        if (response.status === 204) {
          return undefined;
        }
        return response.json || undefined;
    });
  }

  public async updatePetWithForm(petId: number, name?: string, status?: string): Promise<{}> {
    return this.updatePetWithFormWithHttpInfo(petId, name, status)
      .then((response: any) => {
        if (response.status === 204) {
          return undefined;
        }
        return response.json || undefined;
    });
  }

  public async uploadFile(petId: number, additionalMetadata?: string, file?: Blob): Promise<ApiResponse> {
    return this.uploadFileWithHttpInfo(petId, additionalMetadata, file)
      .then((response: any) => {
        if (response.status === 204) {
          return undefined;
        }
        return response.json || undefined;
    });
  }

  public async addPetWithHttpInfo(body: Pet): Promise<ResponseWithHttpInfo<{}>> {
    if (body === null || body === undefined) {
      throw new Error("Required parameter body was null or undefined when calling addPet.");
    }

    const headers = { ...this.configuration?.headers };

    if (this.configuration?.accessToken) {
      const accessToken = typeof this.configuration?.accessToken === "function"
        ? await this.configuration?.accessToken()
        : this.configuration?.accessToken;
      headers["Authorization"] = "Bearer " + accessToken;
    }

    const httpHeaderAccepts: string[] = [
    ];
    const httpHeaderAcceptSelected: string | undefined = selectHeader(httpHeaderAccepts);
    if (httpHeaderAcceptSelected !== undefined) {
      headers["Accept"] = httpHeaderAcceptSelected;
    }
    const consumes: string[] = [
      "application/json",
      "application/xml"
    ];

    const httpContentTypeSelected: string | undefined = selectHeader(consumes);
    if (httpContentTypeSelected !== undefined) {
      headers["Content-Type"] ??= httpContentTypeSelected;
    }
    let options: AxiosRequestConfig = {
      method: "POST",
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

  public async deletePetWithHttpInfo(petId: number, apiKey?: string): Promise<ResponseWithHttpInfo<{}>> {
    if (petId === null || petId === undefined) {
      throw new Error("Required parameter petId was null or undefined when calling deletePet.");
    }

    const headers = { ...this.configuration?.headers };

    if (this.configuration?.accessToken) {
      const accessToken = typeof this.configuration?.accessToken === "function"
        ? await this.configuration?.accessToken()
        : this.configuration?.accessToken;
      headers["Authorization"] = "Bearer " + accessToken;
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
    let options: AxiosRequestConfig = {
      method: "DELETE",
      url: `${this.basePath}/pet/${encodeURIComponent(String(petId))}`,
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

  public async findPetsByNameWithHttpInfo(name: string): Promise<ResponseWithHttpInfo<Pet[]>> {
    if (name === null || name === undefined) {
      throw new Error("Required parameter name was null or undefined when calling findPetsByName.");
    }

    const queryParameters: any = {};
    if (name !== undefined && name !== null) {
      queryParameters["name"] = name as any;
    }

    const headers = { ...this.configuration?.headers };

    if (this.configuration?.accessToken) {
      const accessToken = typeof this.configuration?.accessToken === "function"
        ? await this.configuration?.accessToken()
        : this.configuration?.accessToken;
      headers["Authorization"] = "Bearer " + accessToken;
    }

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
      url: `${this.basePath}/pet/findByName`,
      headers,
      params: queryParameters,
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
        json: json as Pet[],
        headers: res.headers
      };
    }).catch((err: any) => {
      throw err;
    });
  }

  public async findPetsByStatusWithHttpInfo(status: string[]): Promise<ResponseWithHttpInfo<Pet[]>> {
    if (status === null || status === undefined) {
      throw new Error("Required parameter status was null or undefined when calling findPetsByStatus.");
    }

    const queryParameters: any = {};
    if (status) {
      status.forEach((element) => {
        queryParameters["status"] = element as any;
      })
    }

    const headers = { ...this.configuration?.headers };

    if (this.configuration?.accessToken) {
      const accessToken = typeof this.configuration?.accessToken === "function"
        ? await this.configuration?.accessToken()
        : this.configuration?.accessToken;
      headers["Authorization"] = "Bearer " + accessToken;
    }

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
      url: `${this.basePath}/pet/findByStatus`,
      headers,
      params: queryParameters,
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
        json: json as Pet[],
        headers: res.headers
      };
    }).catch((err: any) => {
      throw err;
    });
  }

  public async findPetsByTagsWithHttpInfo(tags: string[]): Promise<ResponseWithHttpInfo<Pet[]>> {
    if (tags === null || tags === undefined) {
      throw new Error("Required parameter tags was null or undefined when calling findPetsByTags.");
    }

    const queryParameters: any = {};
    if (tags) {
      tags.forEach((element) => {
        queryParameters["tags"] = element as any;
      })
    }

    const headers = { ...this.configuration?.headers };

    if (this.configuration?.accessToken) {
      const accessToken = typeof this.configuration?.accessToken === "function"
        ? await this.configuration?.accessToken()
        : this.configuration?.accessToken;
      headers["Authorization"] = "Bearer " + accessToken;
    }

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
      url: `${this.basePath}/pet/findByTags`,
      headers,
      params: queryParameters,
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
        json: json as Pet[],
        headers: res.headers
      };
    }).catch((err: any) => {
      throw err;
    });
  }

  public async getPetByIdWithHttpInfo(petId: number): Promise<ResponseWithHttpInfo<Pet>> {
    if (petId === null || petId === undefined) {
      throw new Error("Required parameter petId was null or undefined when calling getPetById.");
    }

    const headers = { ...this.configuration?.headers };

    if (this.configuration?.apiKeys && this.configuration?.apiKeys["api_key"]) {
      headers["api_key"] = this.configuration?.apiKeys["api_key"];
    }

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
      url: `${this.basePath}/pet/${encodeURIComponent(String(petId))}`,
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
        json: json as Pet,
        headers: res.headers
      };
    }).catch((err: any) => {
      throw err;
    });
  }

  public async updatePetWithHttpInfo(body: Pet): Promise<ResponseWithHttpInfo<{}>> {
    if (body === null || body === undefined) {
      throw new Error("Required parameter body was null or undefined when calling updatePet.");
    }

    const headers = { ...this.configuration?.headers };

    if (this.configuration?.accessToken) {
      const accessToken = typeof this.configuration?.accessToken === "function"
        ? await this.configuration?.accessToken()
        : this.configuration?.accessToken;
      headers["Authorization"] = "Bearer " + accessToken;
    }

    const httpHeaderAccepts: string[] = [
    ];
    const httpHeaderAcceptSelected: string | undefined = selectHeader(httpHeaderAccepts);
    if (httpHeaderAcceptSelected !== undefined) {
      headers["Accept"] = httpHeaderAcceptSelected;
    }
    const consumes: string[] = [
      "application/json",
      "application/xml"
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

  public async updatePetWithFormWithHttpInfo(petId: number, name?: string, status?: string): Promise<ResponseWithHttpInfo<{}>> {
    if (petId === null || petId === undefined) {
      throw new Error("Required parameter petId was null or undefined when calling updatePetWithForm.");
    }

    const headers = { ...this.configuration?.headers };

    if (this.configuration?.accessToken) {
      const accessToken = typeof this.configuration?.accessToken === "function"
        ? await this.configuration?.accessToken()
        : this.configuration?.accessToken;
      headers["Authorization"] = "Bearer " + accessToken;
    }

    const httpHeaderAccepts: string[] = [
    ];
    const httpHeaderAcceptSelected: string | undefined = selectHeader(httpHeaderAccepts);
    if (httpHeaderAcceptSelected !== undefined) {
      headers["Accept"] = httpHeaderAcceptSelected;
    }
    let options: AxiosRequestConfig = {
      method: "POST",
      url: `${this.basePath}/pet/${encodeURIComponent(String(petId))}`,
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

  public async uploadFileWithHttpInfo(petId: number, additionalMetadata?: string, file?: Blob): Promise<ResponseWithHttpInfo<ApiResponse>> {
    if (petId === null || petId === undefined) {
      throw new Error("Required parameter petId was null or undefined when calling uploadFile.");
    }

    const headers = { ...this.configuration?.headers };

    if (this.configuration?.accessToken) {
      const accessToken = typeof this.configuration?.accessToken === "function"
        ? await this.configuration?.accessToken()
        : this.configuration?.accessToken;
      headers["Authorization"] = "Bearer " + accessToken;
    }

    const httpHeaderAccepts: string[] = [
      "application/json"
    ];
    const httpHeaderAcceptSelected: string | undefined = selectHeader(httpHeaderAccepts);
    if (httpHeaderAcceptSelected !== undefined) {
      headers["Accept"] = httpHeaderAcceptSelected;
    }
    let options: AxiosRequestConfig = {
      method: "POST",
      url: `${this.basePath}/pet/${encodeURIComponent(String(petId))}/uploadImage`,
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
        json: json as ApiResponse,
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
