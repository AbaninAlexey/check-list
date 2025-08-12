import './Button.scss'
import {memo} from "react"

const Button = ({children, onClick}) => {

  return (
    <button
      className='button'
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  )
}

export default memo(Button)