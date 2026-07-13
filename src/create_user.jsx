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

  function handleEmailCaptured(value, isValid) {
    setUser((prev) => ({ ...prev, email: value, emailValid: isValid }))
  }

  function handlePasswordCaptured(value, isValid) {
    setUser((prev) => ({ ...prev, password: value, passwordValid: isValid }))
  }

  function handleAgeCaptured(value, isValid) {
    setUser((prev) => ({ ...prev, age: value, ageValid: isValid }))
  }

  return (
    <form className="create-user-form">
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
    </form>
  )
}

export default CreateUser
