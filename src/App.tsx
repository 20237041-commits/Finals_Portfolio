
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './Pages/Home'
import About from './Pages/About'
import Contact from './Pages/Contact'
import Navigational from './Navigational'
import Projects from './Pages/Projects'


function App() {

  return (
    <>

    <BrowserRouter>

    <Navigational/>

    <Routes>
    <Route path='/' element={<Home/>}/>
      <Route path='/Home' element={<Home/>}/>
      <Route path='/About' element={<About/>}/>
      <Route path='/Contact' element={<Contact/>}/>
      <Route path='/Projects' element={<Projects/>}/>
    </Routes>
    
    </BrowserRouter>
      
    </>
  )
}

export default App
