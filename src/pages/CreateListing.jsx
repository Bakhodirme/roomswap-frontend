import { useState } from 'react'
import '../styles/create-listing.css'

const initialFormData = {
  city: '',
  country: '',
  university: '',
  roomType: '',
  monthlyPrice: '',
  availableFrom: '',
  availableUntil: '',
  shortDescription: '',
  fullDescription: '',
}

function validateForm(formData) {
  const nextErrors = {}

  for (const [field, value] of Object.entries(formData)) {
    if (typeof value === 'string' && value.trim() === '') {
      nextErrors[field] = 'This field is required.'
    }
  }

  if (
    formData.monthlyPrice.trim() !== '' &&
    (Number.isNaN(Number(formData.monthlyPrice)) ||
      Number(formData.monthlyPrice) <= 0)
  ) {
    nextErrors.monthlyPrice = 'Monthly price must be greater than 0.'
  }

  if (
    formData.availableFrom &&
    formData.availableUntil &&
    formData.availableUntil < formData.availableFrom
  ) {
    nextErrors.availableUntil =
      'Available until cannot be earlier than available from.'
  }

  if (
    formData.shortDescription.trim() !== '' &&
    formData.shortDescription.trim().length < 20
  ) {
    nextErrors.shortDescription =
      'Short description must be at least 20 characters.'
  }

  return nextErrors
}

function CreateListing() {
  const [formData, setFormData] = useState(initialFormData)
  const [errors, setErrors] = useState({})
  const [successMessage, setSuccessMessage] = useState('')

  function handleChange(event) {
    const { name, value } = event.target

    setFormData((current) => ({
      ...current,
      [name]: value,
    }))

    setErrors((current) => {
      if (!current[name]) {
        return current
      }

      const nextErrors = { ...current }
      delete nextErrors[name]
      return nextErrors
    })

    setSuccessMessage('')
  }

  function handleSubmit(event) {
    event.preventDefault()

    const validationErrors = validateForm(formData)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      setSuccessMessage('')
      return
    }

    setSuccessMessage(
      'Listing form submitted locally. Backend integration is planned for the next version.',
    )
    setFormData(initialFormData)
  }

  return (
    <section className="create-listing">
      <div className="site-container create-listing__container">
        <header className="create-listing__header">
          <h1>Create Listing</h1>
          <p>
            This is a frontend-only prototype form. Submitted data is validated
            locally and not saved to a backend yet.
          </p>
        </header>

        <form className="create-listing__form" onSubmit={handleSubmit} noValidate>
          {Object.keys(errors).length > 0 && (
            <div className="create-listing__error-summary" role="alert">
              Please fix the highlighted fields before submitting.
            </div>
          )}

          {successMessage && (
            <p className="create-listing__success" role="status">
              {successMessage}
            </p>
          )}

          <div className="create-listing__grid">
            <div className="create-listing__field">
              <label htmlFor="city">City</label>
              <input
                id="city"
                name="city"
                type="text"
                value={formData.city}
                onChange={handleChange}
              />
              {errors.city && (
                <p className="create-listing__field-error">{errors.city}</p>
              )}
            </div>

            <div className="create-listing__field">
              <label htmlFor="country">Country</label>
              <input
                id="country"
                name="country"
                type="text"
                value={formData.country}
                onChange={handleChange}
              />
              {errors.country && (
                <p className="create-listing__field-error">{errors.country}</p>
              )}
            </div>

            <div className="create-listing__field">
              <label htmlFor="university">University</label>
              <input
                id="university"
                name="university"
                type="text"
                value={formData.university}
                onChange={handleChange}
              />
              {errors.university && (
                <p className="create-listing__field-error">{errors.university}</p>
              )}
            </div>

            <div className="create-listing__field">
              <label htmlFor="roomType">Room type</label>
              <select
                id="roomType"
                name="roomType"
                value={formData.roomType}
                onChange={handleChange}
              >
                <option value="">Select room type</option>
                <option value="Studio">Studio</option>
                <option value="Private room">Private room</option>
                <option value="One-bedroom apartment">One-bedroom apartment</option>
              </select>
              {errors.roomType && (
                <p className="create-listing__field-error">{errors.roomType}</p>
              )}
            </div>

            <div className="create-listing__field">
              <label htmlFor="monthlyPrice">Monthly price (EUR)</label>
              <input
                id="monthlyPrice"
                name="monthlyPrice"
                type="number"
                min="1"
                value={formData.monthlyPrice}
                onChange={handleChange}
              />
              {errors.monthlyPrice && (
                <p className="create-listing__field-error">
                  {errors.monthlyPrice}
                </p>
              )}
            </div>

            <div className="create-listing__field">
              <label htmlFor="availableFrom">Available from</label>
              <input
                id="availableFrom"
                name="availableFrom"
                type="date"
                value={formData.availableFrom}
                onChange={handleChange}
              />
              {errors.availableFrom && (
                <p className="create-listing__field-error">
                  {errors.availableFrom}
                </p>
              )}
            </div>

            <div className="create-listing__field">
              <label htmlFor="availableUntil">Available until</label>
              <input
                id="availableUntil"
                name="availableUntil"
                type="date"
                value={formData.availableUntil}
                onChange={handleChange}
              />
              {errors.availableUntil && (
                <p className="create-listing__field-error">
                  {errors.availableUntil}
                </p>
              )}
            </div>

            <div className="create-listing__field create-listing__field--full">
              <label htmlFor="shortDescription">Short description</label>
              <textarea
                id="shortDescription"
                name="shortDescription"
                rows="3"
                value={formData.shortDescription}
                onChange={handleChange}
              />
              {errors.shortDescription && (
                <p className="create-listing__field-error">
                  {errors.shortDescription}
                </p>
              )}
            </div>

            <div className="create-listing__field create-listing__field--full">
              <label htmlFor="fullDescription">Full description</label>
              <textarea
                id="fullDescription"
                name="fullDescription"
                rows="6"
                value={formData.fullDescription}
                onChange={handleChange}
              />
              {errors.fullDescription && (
                <p className="create-listing__field-error">
                  {errors.fullDescription}
                </p>
              )}
            </div>
          </div>

          <div className="create-listing__actions">
            <button type="submit">Submit Listing</button>
          </div>
        </form>
      </div>
    </section>
  )
}

export default CreateListing
