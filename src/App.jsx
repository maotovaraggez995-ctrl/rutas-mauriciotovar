import './App.css'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from './home'
import About from './about'
import Navbar from './navbar'
import Contact from './contac'
function App() {

  return(
    <div>
      <BrowserRouter>
      <Navbar></Navbar>
      <Routes>
        <Route path='/' element={<Home></Home>}></Route>
         <Route path='/homecito' element={<Home></Home>}></Route>
         <Route path='/dash' element={<About></About>}></Route>
         <Route path='/msj' element={<Contact></Contact>}></Route>
      </Routes>
     </BrowserRouter>
    </div>
  )
}

export default App