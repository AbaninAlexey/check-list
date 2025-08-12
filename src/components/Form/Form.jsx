import './Form.scss'
import Input from "../Input"
import Button from "../Button"
import {useState} from "react"

const Form = ({create}) => {

  const [value, setValue] = useState({
    title: "",
    body:"",
  })

  const addNewItem = () => {
    const newItem = {
      ...value,
      id: Date.now()
    }

    create(newItem)

    setValue({
      title: "",
      body:"",
    })
  }


  return (
    <form
      className= 'form'
    >
      <Input
        placeholder="Введите заголовок"
        value={value.title}
        onChange={(e) => setValue({...value, title: e.target.value})}
      />
      <Input
        placeholder="Введите текст"
        value={value.body}
        onChange={(e) => setValue({...value, body: e.target.value})}
      />
      <Button onClick={addNewItem}>
        Добавить
      </Button>
    </form>
  )
}

export default Form