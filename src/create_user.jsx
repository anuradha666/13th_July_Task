import { useState } from 'react'
import EmailInput from './email.input.jsx'
import PwdInput from './pwd.input.jsx'
import NumberInput from './number.input.jsx'

function CreateUser() {
  const [user, setUser] = useState({
    email: '',
    emailValid: false,
    password: '',
    passwordValid: false,
    age: '',
    ageValid: false,
  })
  const [submitMessage, setSubmitMessage] = useState('')

  function handleEmailCaptured(value, isValid) {
    setUser((prev) => ({ ...prev, email: value, emailValid: isValid }))
  }

  function handlePasswordCaptured(value, isValid) {
    setUser((prev) => ({ ...prev, password: value, passwordValid: isValid }))
  }

  function handleAgeCaptured(value, isValid) {
    setUser((prev) => ({ ...prev, age: value, ageValid: isValid }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const allValid = user.emailValid && user.passwordValid && user.ageValid
    setSubmitMessage(
      allValid ? 'Success' : 'Please fix the invalid fields before submitting'
    )
  }

  return (
    <form className="create-user-form" onSubmit={handleSubmit} noValidate>
      <label>
        Email
        <EmailInput onEmailCaptured={handleEmailCaptured} />
      </label>

      <label>
        Password
        <PwdInput onPasswordCaptured={handlePasswordCaptured} />
      </label>

      <label>
        Age
        <NumberInput onNumberCaptured={handleAgeCaptured} />
      </label>

      <button type="submit">Submit</button>

      {submitMessage && (
        <p
          className={
            submitMessage === 'Success' ? 'submit-success' : 'field-error'
          }
        >
          {submitMessage}
        </p>
      )}
    </form>
  )
}

export default CreateUser
