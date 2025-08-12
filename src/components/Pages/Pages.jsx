import './Pages.scss'
import classNames from 'classnames'
import {usePagination} from "../../hooks/usePagination"

const Pages = ({totalPages, page, changePage}) => {
  const pages = usePagination(totalPages)

  return (
    <div className="app__pages">
      {pages.map(p => (
        <span
          onClick={() => changePage(p)}
          className={classNames("app__link", {
            "app__link-current": p === page
          })}
          key={p}
        >{p}</span>
      ))}
    </div>
  )
}

export default Pages