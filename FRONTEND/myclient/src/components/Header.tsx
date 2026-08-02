import React from 'react'
import { NavLink } from 'react-router-dom'
import { styled } from "styled-components"
import { useAuth } from "../utils/AuthContext"
import Dropdown from './Dropdown'
import OffCanvas from './OffCanvas'

const Logo = styled.h4`
fontWeight:bold;
color:white;
background: #255d45;
border-radius:0 10px 0 10px;
box-shadow:5px 5px 0 #69cfa6;
padding:5px;`


export const HighlightActiveNav = ({ isActive }: { isActive: boolean }) => {

    return {
      color: isActive ? 'red' : '',
      fontWeight: isActive ? 'bold' : 'normal'

    }
  }

function Header() {

  const [isDark, setIsDark] = React.useState(false)
  const {user} = useAuth()
  const [isOpen, setIsOpen] = React.useState<boolean>(false)

  const toggleOffCanvas = () => {
    setIsOpen(!isOpen)
  }

  const dropdownItems = [

    {label: 'Profile', linkTo: "/profile"},
    {label: 'Logout', linkTo: "/logout"}
  ]

  const dropdownContent = {
    dropdownItems,
    background:'#2e2c2c'
  }

  const toggleTheme = () => {
    const html = document.documentElement;

    if (html.dataset.theme === "dark") {
      html.dataset.theme = "light";
      setIsDark(true)
    } else {
      html.dataset.theme = "dark";
      setIsDark(false)
    }
  };





  return (
    <>
    
    <nav className="relative flex justify-between p-3 border">

      <div className="hidden md:block lg:block">
        <Logo>DOC Manager</Logo>
      </div>
      <div className=' mx-auto flex gap-6 hidden md:flex lg:flex'>
        <NavLink to="/" style={HighlightActiveNav}>
          Home
        </NavLink>

        <NavLink to="/about" style={HighlightActiveNav}>
          About
        </NavLink>
      </div>

      <div className="md:flex lg:flex hidden gap-6">

        <div className='flex'>
          { user?.username ? <h3 className=''>{user.username}</h3> : <NavLink to="/login" style={HighlightActiveNav}>Login</NavLink>}

          { user?.username ? <Dropdown content={dropdownContent} /> : ""}
        </div>

        <button
          onClick={toggleTheme}
          className=""
        >
          {isDark ? "🌓" : "🌞"}
        </button>

      </div>

      <div className="md:hidden lg:hidden ">
        <button type="button" className="hover:pointer-cursor" onClick={toggleOffCanvas}>🟰</button>
      </div>

    </nav>

    { isOpen && <OffCanvas toggleCanvas={toggleOffCanvas} />}
    </>
  )
}

export default Header