import './Input.scss'
import {memo} from "react"

const Input = ({placeholder, onChange, value, type = "text"}) => {

  return (
    <input
      value={value}
      className="input"
      placeholder={placeholder}
      onChange={onChange}
      type={type}
    />
  )
}

export default memo(Input)