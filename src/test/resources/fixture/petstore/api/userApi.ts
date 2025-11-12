import axios, { Axios, AxiosRequestConfig } from "axios";
import { Configuration } from "./configuration";
import { User } from "../model/user";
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

export class UserApi {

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


  public async createUser(body: User): Promise<{}> {
    return this.createUserWithHttpInfo(body)
      .then((response: any) => {
        if (response.status === 204) {
          return undefined;
        }
        return response.json || undefined;
    });
  }

  public async createUsersWithArrayInput(body: User[]): Promise<{}> {
    return this.createUsersWithArrayInputWithHttpInfo(body)
      .then((response: any) => {
        if (response.status === 204) {
          return undefined;
        }
        return response.json || undefined;
    });
  }

  public async createUsersWithListInput(body: User[]): Promise<{}> {
    return this.createUsersWithListInputWithHttpInfo(body)
      .then((response: any) => {
        if (response.status === 204) {
          return undefined;
        }
        return response.json || undefined;
    });
  }

  public async deleteUser(username: string): Promise<{}> {
    return this.deleteUserWithHttpInfo(username)
      .then((response: any) => {
        if (response.status === 204) {
          return undefined;
        }
        return response.json || undefined;
    });
  }

  public async getUserByName(username: string): Promise<User> {
    return this.getUserByNameWithHttpInfo(username)
      .then((response: any) => {
        if (response.status === 204) {
          return undefined;
        }
        return response.json || undefined;
    });
  }

  public async loginUser(username: string, password: string): Promise<string> {
    return this.loginUserWithHttpInfo(username, password)
      .then((response: any) => {
        if (response.status === 204) {
          return undefined;
        }
        return response.json || undefined;
    });
  }

  public async logoutUser(): Promise<{}> {
    return this.logoutUserWithHttpInfo()
      .then((response: any) => {
        if (response.status === 204) {
          return undefined;
        }
        return response.json || undefined;
    });
  }

  public async updateUser(body: User, username: string): Promise<{}> {
    return this.updateUserWithHttpInfo(body, username)
      .then((response: any) => {
        if (response.status === 204) {
          return undefined;
        }
        return response.json || undefined;
    });
  }

  public async createUserWithHttpInfo(body: User): Promise<ResponseWithHttpInfo<{}>> {
    if (body === null || body === undefined) {
      throw new Error("Required parameter body was null or undefined when calling createUser.");
    }

    const headers = { ...this.configuration?.headers };

    const httpHeaderAccepts: string[] = [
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
      url: `${this.basePath}/user`,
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

  public async createUsersWithArrayInputWithHttpInfo(body: User[]): Promise<ResponseWithHttpInfo<{}>> {
    if (body === null || body === undefined) {
      throw new Error("Required parameter body was null or undefined when calling createUsersWithArrayInput.");
    }

    const headers = { ...this.configuration?.headers };

    const httpHeaderAccepts: string[] = [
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
      url: `${this.basePath}/user/createWithArray`,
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

  public async createUsersWithListInputWithHttpInfo(body: User[]): Promise<ResponseWithHttpInfo<{}>> {
    if (body === null || body === undefined) {
      throw new Error("Required parameter body was null or undefined when calling createUsersWithListInput.");
    }

    const headers = { ...this.configuration?.headers };

    const httpHeaderAccepts: string[] = [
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
      url: `${this.basePath}/user/createWithList`,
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

  public async deleteUserWithHttpInfo(username: string): Promise<ResponseWithHttpInfo<{}>> {
    if (username === null || username === undefined) {
      throw new Error("Required parameter username was null or undefined when calling deleteUser.");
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
      url: `${this.basePath}/user/${encodeURIComponent(String(username))}`,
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

  public async getUserByNameWithHttpInfo(username: string): Promise<ResponseWithHttpInfo<User>> {
    if (username === null || username === undefined) {
      throw new Error("Required parameter username was null or undefined when calling getUserByName.");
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
      url: `${this.basePath}/user/${encodeURIComponent(String(username))}`,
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
        json: json as User,
        headers: res.headers
      };
    }).catch((err: any) => {
      throw err;
    });
  }

  public async loginUserWithHttpInfo(username: string, password: string): Promise<ResponseWithHttpInfo<string>> {
    if (username === null || username === undefined) {
      throw new Error("Required parameter username was null or undefined when calling loginUser.");
    }
    if (password === null || password === undefined) {
      throw new Error("Required parameter password was null or undefined when calling loginUser.");
    }

    const queryParameters: any = {};
    if (username !== undefined && username !== null) {
      queryParameters["username"] = username as any;
    }
    if (password !== undefined && password !== null) {
      queryParameters["password"] = password as any;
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
      url: `${this.basePath}/user/login`,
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
        json: json as string,
        headers: res.headers
      };
    }).catch((err: any) => {
      throw err;
    });
  }

  public async logoutUserWithHttpInfo(): Promise<ResponseWithHttpInfo<{}>> {

    const headers = { ...this.configuration?.headers };

    const httpHeaderAccepts: string[] = [
    ];
    const httpHeaderAcceptSelected: string | undefined = selectHeader(httpHeaderAccepts);
    if (httpHeaderAcceptSelected !== undefined) {
      headers["Accept"] = httpHeaderAcceptSelected;
    }
    let options: AxiosRequestConfig = {
      method: "GET",
      url: `${this.basePath}/user/logout`,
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

  public async updateUserWithHttpInfo(body: User, username: string): Promise<ResponseWithHttpInfo<{}>> {
    if (body === null || body === undefined) {
      throw new Error("Required parameter body was null or undefined when calling updateUser.");
    }
    if (username === null || username === undefined) {
      throw new Error("Required parameter username was null or undefined when calling updateUser.");
    }

    const headers = { ...this.configuration?.headers };

    const httpHeaderAccepts: string[] = [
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
      method: "PUT",
      url: `${this.basePath}/user/${encodeURIComponent(String(username))}`,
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
}

function selectHeader(contentTypes: any) {
  if (contentTypes && contentTypes.length > 0) {
    return contentTypes[0];
  } else {
    return undefined;
  }
}
