import './CheckItem.scss'
import Button from "../Button"
import {useState} from "react"
import {useNavigate} from "react-router-dom"

const CheckItem = ({item, onClick}) => {

  const [check, setCheck] = useState(false)
  const router = useNavigate()

  return (
    <div
      className='check-item'
    >
      <span className="check-item__number">
        №{item.id}
      </span>
      <div className="check-list__inner">
        <h2 className="check-item__title">
          {item.title}
        </h2>
        <div className="check-item__body">
          {item.body}
        </div>
        <div className="check-item__buttons">
          <Button onClick={() => onClick(item)}>
            Удалить
          </Button>
          <Button onClick={() => setCheck(!check)}>
            {check ? "✅" : "❌"}
          </Button>
          <Button onClick={() => router(`/post/${item.id}`)}>
            Комментарии
          </Button>
        </div>
      </div>

    </div>
  )
}

export default CheckItem