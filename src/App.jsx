import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import{Routes,Route} from "react-router-dom"
import Navbar from './pages/navbar'
import Home from './pages/Home'
import Lekerdezes from './pages/lekeredezes'
import Post from './pages/Post'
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

    </Routes>
</>
  )
}

export default App
