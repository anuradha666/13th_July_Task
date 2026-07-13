import { useState } from 'react'
import EmailInput from './email.input.jsx'

function CreateUser() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [age, setAge] = useState('')

  return (
    <form>
      <label>
        Email
        <EmailInput onSuccessEvent={setEmail} />
      </label>

      <label>
        Password
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </label>

      <label>
        Age
        <input
          type="number"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
      </label>
    </form>
  )
}

export default CreateUser
