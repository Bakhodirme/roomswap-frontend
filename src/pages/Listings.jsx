import RoomCard from '../components/RoomCard'
import rooms from '../data/rooms'
import '../styles/listings.css'

function Listings() {
  return (
    <section className="listings">
      <header className="listings__header">
        <h1>Browse Room Listings</h1>
        <p>
          Explore current semester swap opportunities posted by exchange
          students across European university cities.
        </p>
      </header>

      <div className="listings__grid">
        {rooms.map((room) => (
          <RoomCard key={room.id} room={room} />
        ))}
      </div>
    </section>
  )
}

export default Listings
