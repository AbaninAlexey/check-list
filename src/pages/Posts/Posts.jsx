import {useEffect, useState} from 'react'
import "./Posts.css"
import checkList from "../../constants/checkList"
import CheckListGroup from "../../components/CheckListGroup"
import Button from "../../components/Button"
import Form from "../../components/Form"
import ItemFilter from "../../components/ItemFilter"
import Modal from "../../components/Modal"
import {useItems} from "../../hooks/useItem"
import ItemsService from "../../API/ItemsService"
import Loader from "../../components/Loader"
import {useFetching} from "../../hooks/useFetching"
import getPageCount from "../../utils/pages"
import Pages from "../../components/Pages"

function Posts() {

  const [checkListItem, setCheckListItem] = useState(() => {
      const saved = localStorage.getItem("list")
      return saved ? JSON.parse(saved) : checkList
    }
  )
  const [filter, setFilter] = useState({sort: "", query: ""})
  const [modal, setModal] = useState(false)
  const [totalPages, setTotalPages] = useState(0)
  const [limit, setLimit] = useState(10)
  const [page, setPage] = useState(1)

  const [fetching, isLoading, error] = useFetching(async () => {
    const response = await ItemsService.getAll(limit, page)
    setCheckListItem(response.data)
    const totalCount = response.headers['x-total-count']
    setTotalPages(getPageCount(totalCount, limit))
  })


  const sortedAndSearchedItems = useItems(checkListItem, filter.sort, filter.query)

  const writeToLocalStorage = (item) => {
    return localStorage.setItem("list", JSON.stringify(item))
  }

  const changePage = (page) => {
    setPage(page)
    fetching(page, limit)
  }

  const createItem = (newItem) => {
    const newItemArr = [...checkListItem, newItem]

    setCheckListItem(newItemArr)

    writeToLocalStorage(newItemArr)
    setModal(false)
  }


  useEffect(() => {
    fetching()
  }, [page])

  const removeItem = (item) => {
    const filtered = checkListItem.filter((i) => i.id !== item.id)
    setCheckListItem(filtered)

    writeToLocalStorage(filtered)
  }

  return (
    <div className="app">
      <div className="app__header">
        <h1>Check List</h1>
        <Button onClick={() => setModal(true)}>Создать пост</Button>
        <Modal
          visible={modal}
          setVisible={setModal}
        >
          <Form create={createItem} />
        </Modal>
        <div className="app__search">
          <ItemFilter
            filter={filter}
            setFilter={setFilter}
          />
        </div>
      </div>
      {error && <h2> Произошла ошибка</h2>}
      {isLoading
        ?
        <div className="app__loader"><Loader /></div>
        :
        <CheckListGroup
          checkList={sortedAndSearchedItems}
          onClick={removeItem}
        />}
      <Pages page={page} changePage={changePage} totalPages={totalPages}/>
    </div>
  )
}

export default Posts
