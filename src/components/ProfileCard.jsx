function ProfileCard({ profile }) {
  const initials = profile.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <article className="profile-card">
      <div className="profile-card__avatar" aria-hidden="true">
        {initials}
      </div>

      <h1>{profile.name}</h1>
      <p className="profile-card__university">{profile.university}</p>

      <dl className="profile-card__meta">
        <div>
          <dt>Current city</dt>
          <dd>{profile.currentCity}</dd>
        </div>
        <div>
          <dt>Destination city</dt>
          <dd>{profile.destinationCity}</dd>
        </div>
        <div>
          <dt>Exchange period</dt>
          <dd>{profile.exchangePeriod}</dd>
        </div>
      </dl>

      <p className="profile-card__bio">{profile.bio}</p>
    </article>
  )
}

export default ProfileCard
