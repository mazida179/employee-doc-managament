import axios, { type AxiosRequestConfig, type AxiosInstance, type InternalAxiosRequestConfig } from 'axios';

type RequestMethods = "GET" | "POST" | "PUT" | "PATCH" | "DELETE"

// version 1
//-----------------------------------
// class HttpService {


//     private readonly baseUrl: URL

//     constructor(baseURL: string) {

//         this.baseUrl = new URL(baseURL.endsWith('/') ? baseURL : `${baseURL}/`)
//     }

//     private async request(requestConfig:AxiosRequestConfig){

//         const response = await axios(requestConfig)

//         return response.data

//     }


//     async get(endpoint: string) {


//         return this.request({
//             url: new URL(endpoint, this.baseUrl).toString(),
//             method: 'GET',
//         })


//     }

//     async post(endpoint: string, body: unknown) {

//         return this.request({
//             url: new URL(endpoint, this.baseUrl).toString(),
//             method:'POST',
//             data:body
//         })

//     }


// }

// version 2
//----------------------------------

// class HttpService {

//     private readonly http: AxiosInstance;

//     constructor(baseURL:string){

//         this.http = axios.create({baseURL})
//     }

//     private async request(config:AxiosRequestConfig){

//         const response = await this.http(config)

//         return response.data
//     }

//     async get(endpoint:string){

//         return await this.request({
//             url:endpoint,
//             method:'GET'
//         })
//     }

//     async post(endpoint:string, body:unknown){
//         return await this.request({
//             url:endpoint,
//             method:'POST',
//             data:body
//         })
//     }

// }


// version 3
//-----------------

class HttpService {

    private readonly http: AxiosInstance;

    constructor(baseURL: string) {
        this.http = axios.create({ baseURL })

        //Argument of type '(config: IntersectionObserver) => InternalAxiosRequestConfig<any>' is not assignable to parameter of type 'AxiosInterceptorFulfilled<InternalAxiosRequestConfig<any>>'.
  //Types of parameters 'config' and 'value' are incompatible.

        this.http.interceptors.request.use(this.requestInterceptor.bind(this), (error)=>Promise.reject(error))
    }


    private requestInterceptor(config:InternalAxiosRequestConfig):InternalAxiosRequestConfig{

        const accessToken = localStorage.getItem('access')

        if(!accessToken){
            return config 
        }

        config.headers.Authorization = `Bearer ${accessToken}` 

        return config 
    }

    private async request<T>(config: AxiosRequestConfig): Promise<T> {

        const response = await this.http(config)

        return response.data
    }

    async get<T>(endpoint: string, params?: Record<string, unknown>) {

        return await this.request<T>({
            url: endpoint,
            method: 'GET',
            params
        })
    }

    async post<T>(endpoint: string, body: unknown, config: AxiosRequestConfig) {

        return this.request<T>({
            url: endpoint,
            method: 'POST',
            data: body,
            ...config
        })
    }

    put<T>(
        endpoint: string,
        body?: unknown,
        config?: AxiosRequestConfig
    ) {

        return this.request<T>({
            method: "PUT",
            url: endpoint,
            data: body,
            ...config,
        });

    }

    patch<T>(
        endpoint: string,
        body?: unknown,
        config?: AxiosRequestConfig
    ) {

        return this.request<T>({
            method: "PATCH",
            url: endpoint,
            data: body,
            ...config,
        });

    }

    delete<T>(
        endpoint: string,
        config?: AxiosRequestConfig
    ) {

        return this.request<T>({
            method: "DELETE",
            url: endpoint,
            ...config,
        });

    }
}


export default HttpService