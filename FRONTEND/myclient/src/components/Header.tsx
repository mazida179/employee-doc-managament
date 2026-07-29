import React from 'react'
import { NavLink } from 'react-router-dom'

function Header() {
  
  const [isDark, setIsDark] = React.useState(false)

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




  const HighlightActiveNav = ({ isActive }: { isActive: boolean }) => {

    return {
      color: isActive ? 'red' : '',
      fontWeight: isActive ? 'bold' : 'normal'

    }
  }
  return (
   <nav className="relative flex items-center py-3 border">

    <div>
      <h4>DOC Manager</h4>
    </div>
  <div className="mx-auto flex gap-6 ">
    <NavLink to="/" style={HighlightActiveNav}>
      Home
    </NavLink>

    <NavLink to="/about" style={HighlightActiveNav}>
      About
    </NavLink>
  </div>

  <button
    onClick={toggleTheme}
    className="absolute right-4"
  >
    {isDark ? "🌓" : "🌞"}
  </button>
</nav>
  )
}

export default Header