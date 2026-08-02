import React from 'react'
import { useAuth } from "../../utils/AuthContext"
import DashboardLayout from '../DashboardLayout'


function EmployeeDashboard() {
  const {user} = useAuth()
  const roles = user?.groups

 


  return (
      <div>EmployeeDashboard</div>
  )
}

export default EmployeeDashboard