import './Modal.scss'
import classNames from "classnames"

const Modal = ({children, visible, setVisible}) => {


  return (
    <div
      className = {classNames("modal", {
        "is-active": visible
      })}
      onClick={() => setVisible(false)}
    >
      <div className="modal__content" onClick={e => e.stopPropagation()}>
        {children}
      </div>
    </div>
  )
}

export default Modal