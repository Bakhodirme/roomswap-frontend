import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import rooms from '../data/rooms'
import '../styles/room-details.css'

function formatDate(value) {
  return new Date(value).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function RoomDetails() {
  const { id } = useParams()
  const [showSwapMessage, setShowSwapMessage] = useState(false)
  const room = rooms.find((item) => item.id === id)

  if (!room) {
    return (
      <section className="room-details room-details--not-found">
        <div className="site-container room-details__container">
          <article className="room-details__not-found-card">
            <h1>Room not found</h1>
            <p>The listing you are looking for does not exist or was removed.</p>
            <Link className="room-details__back-link" to="/rooms">
              Back to Browse Rooms
            </Link>
          </article>
        </div>
      </section>
    )
  }

  return (
    <section className="room-details">
      <div className="site-container room-details__container">
        <header className="room-details__header">
          <p className="room-details__location">
            {room.city}, {room.country}
          </p>
          <h1>{room.title}</h1>
          <p className="room-details__subtitle">{room.shortDescription}</p>
        </header>

        <div className="room-details__layout">
          <article className="room-details__card">
            <h2>Main room information</h2>
            <dl className="room-details__list">
              <div>
                <dt>University</dt>
                <dd>{room.university}</dd>
              </div>
              <div>
                <dt>Price</dt>
                <dd>
                  {room.price} {room.currency}/month
                </dd>
              </div>
              <div>
                <dt>Room type</dt>
                <dd>{room.roomType}</dd>
              </div>
              <div>
                <dt>Available from</dt>
                <dd>{formatDate(room.availableFrom)}</dd>
              </div>
              <div>
                <dt>Available until</dt>
                <dd>{formatDate(room.availableUntil)}</dd>
              </div>
            </dl>

            <h3>Description</h3>
            <p className="room-details__description">{room.fullDescription}</p>
          </article>

          <aside className="room-details__card">
            <h2>Owner and swap information</h2>
            <dl className="room-details__list">
              <div>
                <dt>Owner name</dt>
                <dd>{room.ownerName}</dd>
              </div>
              <div>
                <dt>Owner university</dt>
                <dd>{room.ownerUniversity}</dd>
              </div>
              <div>
                <dt>Current city</dt>
                <dd>{room.ownerCurrentCity}</dd>
              </div>
              <div>
                <dt>Destination city</dt>
                <dd>{room.ownerDestinationCity}</dd>
              </div>
            </dl>

            <button
              type="button"
              className="room-details__request-button"
              onClick={() => setShowSwapMessage(true)}
            >
              Request Swap
            </button>

            {showSwapMessage && (
              <p className="room-details__request-message">
                Swap request feature is planned for the next version.
              </p>
            )}
          </aside>
        </div>

        <Link className="room-details__back-link" to="/rooms">
          Back to Browse Rooms
        </Link>
      </div>
    </section>
  )
}

export default RoomDetails
