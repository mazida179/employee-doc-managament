export type User = {
    "id":number,
    "username":string,
    "email":string,
    "first_name":string,
    "last_name":string,
    "is_staff":string,
    "is_active":string,
    "groups":string[],
    "data_joined":string
}

export type UserCreate = {
    "username":string,
    "email":string,
    "first_name":string,
    "last_name":string,
    "password":string,
    "re_password":string
}

export type ActivateAccount = {
    "uid":string,
    "token":string
}

export type Token = {
    access:string,
    refresh:string
}