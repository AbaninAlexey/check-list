  import './AppRouter.scss'
  import {Route, Routes} from "react-router-dom"
  import NotFound from "../NotFound"
  import {routes} from "../../router/routes"

  const AppRouter = () => {

    return (
      <Routes>
        {routes.map((route) => (
          <Route path={route.path} element={<route.component />} key={route.path}/>
        ))}
        <Route path="*" element={<NotFound />} />
      </Routes>
    )
  }

  export default AppRouter