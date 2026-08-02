import React from 'react'
import { useAuth } from './AuthContext'
import { Outlet, Navigate } from 'react-router-dom'
import type {User} from './../types/user'


type PropType = {
  allowedRoles?:string[],
}

function ProtectedRoute({allowedRoles}:PropType){

  const user: User = JSON.parse(localStorage.getItem('user') as string);

  if(!user){
    return <Navigate to='/login' replace={true} />
  }

  if(allowedRoles && allowedRoles.length > 0){

    const roles = user.groups || []

    const hasPermission = allowedRoles.some(allowedRole => roles.some(role => role.toLocaleLowerCase() == allowedRole.toLocaleLowerCase()))

    if(!hasPermission){
      return <Navigate to='/unauthorized' replace={true} />
    }
  }

  return <Outlet />

}

export default ProtectedRoute