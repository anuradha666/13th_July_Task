import { useState } from 'react'

const PASSWORD_REGEX = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{10,}$/

function PwdInput({ onSuccessEvent }) {
  const [value, setValue] = useState('')
  const [touched, setTouched] = useState(false)

  const isValid = PASSWORD_REGEX.test(value)

  function handleChange(e) {
    const newValue = e.target.value
    setValue(newValue)
    setTouched(true)
    if (PASSWORD_REGEX.test(newValue) && onSuccessEvent) {
      onSuccessEvent(newValue)
    }
  }

  return (
    <div className="input-field">
      <input
        type="password"
        placeholder="Password"
        value={value}
        onChange={handleChange}
      />
      {touched && !isValid && (
        <p className="field-error">
          Password must be at least 10 characters and include an uppercase
          letter, a lowercase letter, a number, and a special character
        </p>
      )}
    </div>
  )
}

export default PwdInput
