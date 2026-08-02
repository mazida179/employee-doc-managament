import React from 'react'
import Header from './Header'
import { NavLink, Outlet } from 'react-router-dom'
import { HighlightActiveNav } from './Header'

interface DashboardLayoutProp {
  children: React.ReactNode
}

function DashboardLayout() {
  return (
    <div className="grid gap-x-1 md:grid-cols-6 lg:grid-cols-6 md:grid-rows-[auto_1fr] lg:grid-rows-[auto_1fr] h-screen">
      <div className="lg:col-span-6 md:col-span-6">
        <Header />
      </div>

      <div className="flex flex-col items-start bg-gray-800 text-white">
        <NavLink end to="" style={HighlightActiveNav}>Dashborad</NavLink>
        <NavLink to="profile" replace={true} style={HighlightActiveNav}>Profile</NavLink>
      </div>

      <div className="lg:col-span-5 md:col-span-5 flex flex-col items-start bg-gray-700 text-white">
       <Outlet/>
      </div>
    </div>
  )
}

export default DashboardLayout