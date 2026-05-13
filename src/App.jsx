import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import CreateListing from './pages/CreateListing'
import Home from './pages/Home'
import Listings from './pages/Listings'
import Profile from './pages/Profile'
import RoomDetails from './pages/RoomDetails'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="rooms" element={<Listings />} />
          <Route path="rooms/:id" element={<RoomDetails />} />
          <Route path="profile" element={<Profile />} />
          <Route path="create-listing" element={<CreateListing />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
