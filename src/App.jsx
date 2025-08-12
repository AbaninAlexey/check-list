import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";
import Posts from "./pages/Posts"
import About from "./pages/About"
import Navbar from "./components/Navbar"
import NotFound from "./components/NotFound"
import AppRouter from "./components/AppRouter"

function App() {
  return (
    <Router>
      <Navbar/>
      <AppRouter/>
    </Router>
  )
}

export default App
