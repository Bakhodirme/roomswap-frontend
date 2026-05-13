import { Link } from 'react-router-dom'
import '../styles/home.css'

function Home() {
  return (
    <div className="home">
      <section className="home__hero">
        <p className="home__eyebrow">RoomSwap Prototype</p>
        <h1>Swap rooms with exchange students moving the opposite way</h1>
        <p className="home__subtitle">
          RoomSwap helps students who are leaving one city and arriving in
          another discover possible room exchanges for a semester.
        </p>
        <div className="home__actions">
          <Link to="/rooms" className="home__button home__button--primary">
            Browse Rooms
          </Link>
          <Link
            to="/create-listing"
            className="home__button home__button--secondary"
          >
            Create Listing
          </Link>
        </div>
      </section>

      <section className="home__section">
        <h2>The problem</h2>
        <p>
          Exchange students often need temporary housing for just a few months,
          which can be expensive and hard to arrange in a new city.
        </p>
        <p>
          RoomSwap aims to make this easier by helping students discover
          potential swap matches with others moving in the opposite direction.
        </p>
      </section>

      <section className="home__section">
        <h2>How it works</h2>
        <div className="home__steps">
          <article className="home__step">
            <p className="home__step-number">1</p>
            <h3>Create your room listing</h3>
            <p>Share your location, timing, and basic room details.</p>
          </article>

          <article className="home__step">
            <p className="home__step-number">2</p>
            <h3>Find students moving to your city</h3>
            <p>Browse listings and look for matching exchange periods.</p>
          </article>

          <article className="home__step">
            <p className="home__step-number">3</p>
            <h3>Request a swap</h3>
            <p>Contact a potential match and discuss the exchange details.</p>
          </article>
        </div>
      </section>

      <section className="home__status">
        <h2>Status</h2>
        <p>
          This is an ongoing frontend prototype for a thesis-related project.
          Backend features, authentication, and database support are planned in
          future steps.
        </p>
      </section>
    </div>
  )
}

export default Home
