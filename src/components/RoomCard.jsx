import { Link } from 'react-router-dom'
import '../styles/room-card.css'

function formatDate(value) {
  return new Date(value).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  })
}

function RoomCard({ room }) {
  const location = `${room.city}, ${room.country}`
  const availability = `${formatDate(room.availableFrom)} - ${formatDate(room.availableUntil)}`

  return (
    <article className="room-card">
      <div className="room-card__top">
        <h3>{room.title}</h3>
        <p className="room-card__location">{location}</p>
      </div>

      <dl className="room-card__meta">
        <div>
          <dt>University</dt>
          <dd>{room.university}</dd>
        </div>
        <div>
          <dt>Price</dt>
          <dd className="room-card__price">
            {room.price} {room.currency}/month
          </dd>
        </div>
        <div>
          <dt>Room type</dt>
          <dd>{room.roomType}</dd>
        </div>
        <div>
          <dt>Available</dt>
          <dd>{availability}</dd>
        </div>
      </dl>

      <p className="room-card__description">{room.shortDescription}</p>

      <Link className="room-card__link" to={`/rooms/${room.id}`}>
        View details
      </Link>
    </article>
  )
}

export default RoomCard
