import { useState } from 'react'
import './App.css'
import{Routes,Route} from "react-router-dom"
import Navbar from './pages/navbar'
import Home from './pages/Home'
import Lekerdezes from './pages/lekeredezes'
import Post from './pages/Post'
import { Modositas } from './pages/modositas'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <Navbar></Navbar>
       </div>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/lekerdezes' element={<Lekerdezes />}/>
      <Route path='/Post' element={<Post />}/>
      <Route path='/Modositas' element={<Modositas />}/>


    </Routes>
</>
  )
}

export default App
