import './ItemFilter.scss'
import Select from "../Select"
import Input from "../Input"

const ItemFilter = ({filter, setFilter}) => {

  return (
    <div
      className='item-filter'
    >
      <Select
        defaultValue="Сортировка по"
        onChange={selectedSort => setFilter({...filter, sort: selectedSort})}
        value={filter.sort}
        options={[
          {
            name: "По названию",
            value: "title",
          },
          {
            name: "По описанию",
            value: "body",
          },
          {
            name: "По ID",
            value: "id",
          },
        ]}
      />
      <Input
        placeholder="Поиск..."
        type="search"
        value={filter.query}
        onChange={(e) => setFilter({...filter, query: e.target.value})}/>
    </div>
  )
}

export default ItemFilter