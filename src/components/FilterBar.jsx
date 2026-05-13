import '../styles/filter-bar.css'

function FilterBar({
  cityOptions,
  roomTypeOptions,
  cityFilter,
  roomTypeFilter,
  maxPriceFilter,
  onCityChange,
  onRoomTypeChange,
  onMaxPriceChange,
}) {
  return (
    <section className="filter-bar" aria-label="Room filters">
      <div className="filter-bar__field">
        <label htmlFor="city-filter">City</label>
        <select id="city-filter" value={cityFilter} onChange={onCityChange}>
          <option value="all">All cities</option>
          {cityOptions.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-bar__field">
        <label htmlFor="room-type-filter">Room type</label>
        <select
          id="room-type-filter"
          value={roomTypeFilter}
          onChange={onRoomTypeChange}
        >
          <option value="all">All room types</option>
          {roomTypeOptions.map((roomType) => (
            <option key={roomType} value={roomType}>
              {roomType}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-bar__field">
        <label htmlFor="max-price-filter">Max price (EUR)</label>
        <input
          id="max-price-filter"
          type="number"
          min="0"
          placeholder="Any price"
          value={maxPriceFilter}
          onChange={onMaxPriceChange}
        />
      </div>
    </section>
  )
}

export default FilterBar
