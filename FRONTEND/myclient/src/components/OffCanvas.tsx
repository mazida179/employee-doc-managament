import React from 'react'
import { NavLink } from 'react-router-dom';

interface CanvasProp {
    toggleCanvas:() => void;
}

function OffCanvas({toggleCanvas}:CanvasProp) {
  return (
    <div className="w-10/12 h-dvh z-10  fixed top-0 right-0 md:hidden lg:hidden flex flex-row">
        <div className="bg-gray-900 opacity-50">
          <button type="button" onClick={toggleCanvas} className="hover:cursor-pointer m-4">❌</button>
        </div>
        <div className="nav-container flex-1 bg-white ">
          <p className='p-2 bg-white text-center border-b-1 hover:bg-gray-500 hover:text-white'><NavLink to='/' className="block" onClick={toggleCanvas}>Home</NavLink></p>
          <p className='p-2 bg-white text-center hover:bg-gray-500 hover:text-white'><NavLink to='/' className="block">Home</NavLink></p>
        </div>
    </div>
  )
}

export default OffCanvas