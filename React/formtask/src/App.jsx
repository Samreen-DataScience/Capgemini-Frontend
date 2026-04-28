import React, { useState } from 'react'
import './App.css'

const App = () => {
  const [formData, setFormData] = useState({
    name: '',
    message: '',
    city: 'hyderabad',
    gender: '',
    placement: ''
  })
  const [errors, setErrors] = useState({})

  function validate(data) {
    const newErrors = {}

    if (!data.name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!data.message.trim()) {
      newErrors.message = 'Message is required'
    }

    if (!data.gender) {
      newErrors.gender = 'Please select gender'
    }

    if (!data.placement) {
      newErrors.placement = 'Please select placement status'
    }

    return newErrors
  }

  function handleChange(e) {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))

    setErrors((prev) => ({
      ...prev,
      [name]: ''
    }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const validationErrors = validate(formData)

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setErrors({})
    console.log('Name:', formData.name)
    console.log('Message:', formData.message)
    console.log('City:', formData.city)
    console.log('Gender:', formData.gender)
    console.log('Placement Status:', formData.placement)
  }

  return (
    <div className="page-bg">
      <form className="student-form" onSubmit={handleSubmit}>
        <h1>Student Details</h1>

        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            className={errors.name ? 'input-error' : ''}
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
          />
          {errors.name && <p className="error-text">{errors.name}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            className={errors.message ? 'input-error' : ''}
            value={formData.message}
            onChange={handleChange}
            placeholder="Write your message"
          ></textarea>
          {errors.message && <p className="error-text">{errors.message}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="city">City</label>
          <select id="city" name="city" value={formData.city} onChange={handleChange}>
            <option value="hyderabad">Hyderabad</option>
            <option value="punjab">Punjab</option>
            <option value="telangana">Telangana</option>
          </select>
        </div>

        <div className="form-group">
          <p className="group-title">Gender</p>
          <div className="radio-row">
            <label>
              <input
                type="radio"
                id="male"
                name="gender"
                value="male"
                checked={formData.gender === 'male'}
                onChange={handleChange}
              />
              Male
            </label>
            <label>
              <input
                type="radio"
                id="female"
                name="gender"
                value="female"
                checked={formData.gender === 'female'}
                onChange={handleChange}
              />
              Female
            </label>
          </div>
          {errors.gender && <p className="error-text">{errors.gender}</p>}
        </div>

        <div className="form-group">
          <p className="group-title">Placement Status</p>
          <div className="radio-row">
            <label>
              <input
                type="radio"
                id="placed"
                name="placement"
                value="placed"
                checked={formData.placement === 'placed'}
                onChange={handleChange}
              />
              Placed
            </label>
            <label>
              <input
                type="radio"
                id="not-placed"
                name="placement"
                value="not placed"
                checked={formData.placement === 'not placed'}
                onChange={handleChange}
              />
              Not Placed
            </label>
          </div>
          {errors.placement && <p className="error-text">{errors.placement}</p>}
        </div>

        <button type="submit" className="submit-btn">Submit</button>
      </form>
    </div>
  )
}

export default App
