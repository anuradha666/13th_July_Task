import { useState } from 'react'
import EmailInput from './email.input.jsx'
import PwdInput from './pwd.input.jsx'

function CreateUser() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [age, setAge] = useState('')

  return (
    <form className="create-user-form">
      <label>
        Email
        <EmailInput onSuccessEvent={setEmail} />
      </label>

      <label>
        Password
        <PwdInput onSuccessEvent={setPassword} />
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
