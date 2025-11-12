import { URL } from "url";
import * as aws4 from "aws4";
import * as qs from "querystring";
import { AxiosRequestConfig, AxiosHeaders } from "axios";
import { AwsSigV4Credentials } from "./configuration";

export async function signRequest(
  options: AxiosRequestConfig,
  credentials: AwsSigV4Credentials,
  signingUrl?: string
): Promise<AxiosRequestConfig> {
  const fullUrl = (signingUrl || options.url) + (options.params ? `?${qs.stringify(options.params)}` : "");
  const url = new URL(fullUrl);
  const { data, headers, method } = options;
  const unsignedRequest = {
    body: data,
    method,
    headers: headers as AxiosHeaders,
    host: url.host,
    path: url.pathname + url.search,
    service: "execute-api",
    region: credentials.region || "eu-central-1",
  };
  const { headers: signedHeaders } = aws4.sign(unsignedRequest, credentials);
  const signedRequest: AxiosRequestConfig = {
    ...options,
    headers: signedHeaders as { [key: string]: string | string[] | undefined },
  };
  delete signedRequest.headers?.Host;
  return signedRequest;
}
