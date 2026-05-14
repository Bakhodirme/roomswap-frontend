import { Link } from 'react-router-dom'
import ProfileCard from '../components/ProfileCard'
import rooms from '../data/rooms'
import '../styles/profile.css'

const sampleProfile = {
  name: 'Bakhodir Rasulov',
  university: 'Riga Technical University',
  currentCity: 'Riga',
  destinationCity: 'Munich',
  exchangePeriod: 'Sep 2026 - Jan 2027',
  bio: 'Computer Systems student testing RoomSwap, a frontend prototype for exchange students.',
}

function formatDate(value) {
  return new Date(value).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  })
}

function Profile() {
  const myListing = rooms.find(
    (room) =>
      room.ownerCurrentCity === sampleProfile.currentCity &&
      room.ownerDestinationCity === sampleProfile.destinationCity,
  )

  return (
    <section className="profile">
      <div className="site-container profile__container">
        <header className="profile__header">
          <h2>Student Profile</h2>
          <p>
            This page shows a local mock profile for the current frontend
            prototype.
          </p>
        </header>

        <div className="profile__layout">
          <ProfileCard profile={sampleProfile} />

          <article className="profile-panel">
            <h3>Exchange overview</h3>
            <p>
              Preparing to move from <strong>{sampleProfile.currentCity}</strong>{' '}
              to <strong>{sampleProfile.destinationCity}</strong> for one semester
              and looking for a room swap match.
            </p>
            <p>
              Focus area: frontend development with React and JavaScript for an
              exchange student room-swapping platform.
            </p>
          </article>
        </div>

        <section className="profile-listing">
          <h3>My listing</h3>

          {myListing ? (
            <article className="profile-listing__card">
              <p className="profile-listing__label">Connected room listing</p>
              <h4>{myListing.title}</h4>
              <p className="profile-listing__location">
                {myListing.city}, {myListing.country}
              </p>

              <dl className="profile-listing__meta">
                <div>
                  <dt>University</dt>
                  <dd>{myListing.university}</dd>
                </div>
                <div>
                  <dt>Price</dt>
                  <dd>
                    {myListing.price} {myListing.currency}/month
                  </dd>
                </div>
                <div>
                  <dt>Room type</dt>
                  <dd>{myListing.roomType}</dd>
                </div>
                <div>
                  <dt>Available</dt>
                  <dd>
                    {formatDate(myListing.availableFrom)} -{' '}
                    {formatDate(myListing.availableUntil)}
                  </dd>
                </div>
              </dl>

              <p className="profile-listing__description">
                {myListing.shortDescription}
              </p>

              <Link
                className="profile-listing__link"
                to={`/rooms/${myListing.id}`}
              >
                View listing details
              </Link>
            </article>
          ) : (
            <p className="profile-listing__empty">
              No connected listing found yet for this profile.
            </p>
          )}
        </section>
      </div>
    </section>
  )
}

export default Profile
