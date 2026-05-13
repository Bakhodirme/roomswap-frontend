import { NavLink } from 'react-router-dom'
import '../styles/navbar.css'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/rooms', label: 'Browse Rooms' },
  { to: '/profile', label: 'Profile' },
  { to: '/create-listing', label: 'Create Listing' },
]

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar__inner">
        <NavLink to="/" end className="navbar__brand">
          RoomSwap
        </NavLink>
        <nav className="navbar__links" aria-label="Main navigation">
          {links.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                isActive ? 'navbar__link navbar__link--active' : 'navbar__link'
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Navbar
