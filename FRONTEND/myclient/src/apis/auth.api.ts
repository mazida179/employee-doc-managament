import type {UserCreate, User, ActivateAccount, Token } from '../types/user'
import HttpService  from "../services/http.service"

const api = new HttpService('http://127.0.0.1:8000/api')


export const authAPI = {

    creatUser:(data:unknown) => api.post<User>("/users/", data, {method:'POST'} ),
    loginUser: (data:unknown) => api.post<Token>("/token/", data, {method:'POST'} ), 
    getProfile: () => api.get<User>("/users/me/")
}
