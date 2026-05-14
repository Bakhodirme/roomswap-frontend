import { Link } from 'react-router-dom'
import '../styles/home.css'

function Home() {
  return (
    <div className="home">
      <section className="home__hero-section">
        <div className="site-container home__hero">
          <div className="home__hero-main">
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
          </div>

          <aside className="home__hero-preview" aria-label="Room swap preview">
            <p className="home-preview__tag">Preview</p>
            <h2>Example swap direction</h2>

            <div className="home-preview__route">
              <div>
                <p className="home-preview__city">Riga</p>
                <p>Student leaves for exchange</p>
              </div>
              <span aria-hidden="true">&lt;-&gt;</span>
              <div>
                <p className="home-preview__city">Munich</p>
                <p>Another student moves in</p>
              </div>
            </div>

            <ul className="home-preview__list">
              <li>
                <span>Exchange period</span>
                <strong>Sep 2026 - Jan 2027</strong>
              </li>
              <li>
                <span>Room type</span>
                <strong>Studio or private room</strong>
              </li>
              <li>
                <span>Goal</span>
                <strong>Match opposite directions</strong>
              </li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="home__content-section home__content-section--problem">
        <div className="site-container home__section home__section--problem">
          <h2>The problem</h2>
          <p>
            Exchange students often need temporary housing for just a few
            months, which can be expensive and hard to arrange in a new city.
          </p>
          <p>
            RoomSwap aims to make this easier by helping students discover
            potential swap matches with others moving in the opposite direction.
          </p>
        </div>
      </section>

      <section className="home__content-section home__content-section--steps">
        <div className="site-container home__section home__section--steps">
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
        </div>
      </section>

      <section className="home__content-section home__content-section--status">
        <div className="site-container home__status">
          <h2>Status</h2>
          <p>
            RoomSwap is currently a frontend prototype. Backend features,
            authentication, and database support are planned for future
            versions.
          </p>
        </div>
      </section>
    </div>
  )
}

export default Home
