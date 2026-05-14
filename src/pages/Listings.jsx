import { useState } from 'react'
import FilterBar from '../components/FilterBar'
import RoomCard from '../components/RoomCard'
import rooms from '../data/rooms'
import '../styles/listings.css'

function Listings() {
  const [cityFilter, setCityFilter] = useState('all')
  const [roomTypeFilter, setRoomTypeFilter] = useState('all')
  const [maxPriceFilter, setMaxPriceFilter] = useState('')

  const cityOptions = [...new Set(rooms.map((room) => room.city))].sort(
    (a, b) => a.localeCompare(b),
  )
  const roomTypeOptions = [...new Set(rooms.map((room) => room.roomType))].sort(
    (a, b) => a.localeCompare(b),
  )

  const hasMaxPrice = maxPriceFilter !== ''
  const maxPrice = Number(maxPriceFilter)

  const filteredRooms = rooms.filter((room) => {
    const matchesCity = cityFilter === 'all' || room.city === cityFilter
    const matchesRoomType =
      roomTypeFilter === 'all' || room.roomType === roomTypeFilter
    const matchesPrice = !hasMaxPrice || room.price <= maxPrice

    return matchesCity && matchesRoomType && matchesPrice
  })

  return (
    <section className="listings">
      <div className="site-container listings__container">
        <header className="listings__header">
          <h1>Browse Room Listings</h1>
          <p>
            Explore current semester swap opportunities posted by exchange
            students across European university cities.
          </p>
        </header>

        <FilterBar
          cityOptions={cityOptions}
          roomTypeOptions={roomTypeOptions}
          cityFilter={cityFilter}
          roomTypeFilter={roomTypeFilter}
          maxPriceFilter={maxPriceFilter}
          onCityChange={(event) => setCityFilter(event.target.value)}
          onRoomTypeChange={(event) => setRoomTypeFilter(event.target.value)}
          onMaxPriceChange={(event) => setMaxPriceFilter(event.target.value)}
        />

        <p className="listings__count">
          Showing {filteredRooms.length} of {rooms.length} rooms
        </p>

        {filteredRooms.length > 0 ? (
          <div className="listings__grid">
            {filteredRooms.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>
        ) : (
          <section className="listings__empty">
            <h2>No rooms found</h2>
            <p>Try changing one or more filters to see more listings.</p>
          </section>
        )}
      </div>
    </section>
  )
}

export default Listings
