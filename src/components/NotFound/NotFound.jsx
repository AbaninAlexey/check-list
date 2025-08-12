import './NotFound.scss'
import classNames from 'classnames'

const NotFound = (props) => {
  const {
    className,
  } = props

  return (
    <div
      className={classNames(className, 'not-found')}
    >
      Тут ничего нет :(
    </div>
  )
}

export default NotFound