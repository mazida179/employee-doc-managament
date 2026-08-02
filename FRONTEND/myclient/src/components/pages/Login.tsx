import React from 'react'
import { useForm, type SubmitHandler } from 'react-hook-form'
import Input from '../Input'
import type { LoginFormVale } from '../../types/loginForm'
import type { User } from "../../types/user"
import { useAuth } from '../../utils/AuthContext'
import { authAPI } from "../../apis/auth.api"
import { Navigate } from 'react-router-dom'

function Login() {

    const {
        register,
        handleSubmit,
        watch,
        reset,

        formState: { errors, isSubmitSuccessful }
    } = useForm<LoginFormVale>()
    const { user, setProfile, logout, storeAccessToken } = useAuth()


    const onSubmit = (data: LoginFormVale) => {
        authAPI.loginUser(data).then(response => {
            if (response.access) {

                storeAccessToken(response)
                authAPI
                    .getProfile()
                    .then((user: User) => {

                        setProfile(user)

                       
                    })
                    .catch(err => console.log(err.response));
            }
        });
    };

    return (
        <>

        { user ? <Navigate to = '/dashboard' replace={true} /> : (

            <div className='w-100 mx-auto border p-0 mt-6 '>
                <h2 className="bg-blue-900 p-3">Login</h2>
                {isSubmitSuccessful}

                <form onSubmit={handleSubmit(onSubmit)} className="p-4">

                    <Input label="username" required={true} placeholder='Enter username' register={register} />
                    <Input type='password' label="password" required={true} placeholder='Enter password' register={register} />

                    <button type="submit" className='btn loginBtn mt-2 text-center'>Login</button>
                </form>
            </div>
        )}

        </>
    )
}

export default Login