import { useState } from 'react'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function EmailInput({ onSuccessEvent }) {
  const [value, setValue] = useState('')
  const [touched, setTouched] = useState(false)

  const isValid = EMAIL_REGEX.test(value)

  function handleChange(e) {
    const newValue = e.target.value
    setValue(newValue)
    setTouched(true)
    if (EMAIL_REGEX.test(newValue) && onSuccessEvent) {
      onSuccessEvent(newValue)
    }
  }

  return (
    <div className="input-field">
      <input
        type="email"
        placeholder="Email"
        value={value}
        onChange={handleChange}
      />
      {touched && !isValid && (
        <p className="field-error">Enter a valid email address</p>
      )}
    </div>
  )
}

export default EmailInput
