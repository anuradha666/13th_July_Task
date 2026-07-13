import { useState } from 'react'

function NumberInput({ onSuccessEvent, onNumberCaptured }) {
  const [value, setValue] = useState('')

  function handleChange(e) {
    const raw = e.target.value
    const digitsAndHyphen = raw.replace(/[^0-9-]/g, '')
    const filtered =
      digitsAndHyphen[0] === '-'
        ? '-' + digitsAndHyphen.slice(1).replace(/-/g, '')
        : digitsAndHyphen.replace(/-/g, '')
    const filteredIsValid = /^-?\d+$/.test(filtered)

    setValue(filtered)
    if (filteredIsValid && onSuccessEvent) {
      onSuccessEvent(filtered)
    }
    if (onNumberCaptured) {
      onNumberCaptured(filtered, filteredIsValid)
    }
  }

  return (
    <div className="input-field">
      <input
        type="text"
        inputMode="numeric"
        placeholder="Number"
        value={value}
        onChange={handleChange}
      />
    </div>
  )
}

export default NumberInput
