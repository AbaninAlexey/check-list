import {useParams} from "react-router-dom"
import {useEffect, useState} from "react"
import ItemsService from "../../API/ItemsService"
import {useFetching} from "../../hooks/useFetching"
import Loader from "../../components/Loader"

const PostIdPage = () => {
  const params = useParams()
  const [post, setPost] = useState({})
  const [comments, setComments] = useState([])

  const [fetching, isLoading, error] = useFetching(async (id) => {
    const responce = await ItemsService.getPost(id)
    setPost(responce.data)
  })

  const [fetchingComm, isLoadingComm, errorComm] = useFetching(async (id) => {
    const responce = await ItemsService.getComments(id)
    setComments(responce.data)
  })

  useEffect(() => {
    fetching(params.id)
    fetchingComm(params.id)
  }, [])

  return (
    <div>
      <h1>Вы открыли страницу поста ID = {params.id}</h1>
      {isLoading
        ? <Loader />
        : <div>
          <div>{post.id}.{post.title}</div>
        </div>
      }
      {isLoadingComm
        ? <p>Комментарии</p>
        : <div>
          <h2>Комментарии</h2>
          <div style={{marginBlock: 10, padding: 10}}>{comments.map(comm =>
            <div style={{marginBlock: 10, padding: 10}} key={comm.email}>
              {comm.email}
              {comm.body}
            </div>
          )}</div>
        </div>
      }
    </div>
  )
}

export default PostIdPage