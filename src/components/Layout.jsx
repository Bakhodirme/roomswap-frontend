import { Outlet } from 'react-router-dom'
import Footer from './Footer'
import Navbar from './Navbar'
import '../styles/layout.css'

function Layout() {
  return (
    <div className="layout">
      <Navbar />
      <main className="layout__content">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default Layout
