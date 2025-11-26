import { useState } from 'react'
import {Route, Routes} from 'react-router-dom'
import './App.css'
import Join from './component/Join'
import Login from './component/Login'
import Home from './component/Home'
import Board from './component/Board'
import BoardEdit from './component/BoardEdit'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
        <Route path='/join' element={<Join></Join>}></Route>
        <Route path='/login' element={<Login></Login>}></Route>
        <Route path='/' element={<Home></Home>}></Route>
        <Route path='/board' element={<Board></Board>}></Route>
        <Route path='/boardedit' element={<BoardEdit></BoardEdit>}></Route>
      </Routes>
    </>
  )
}

export default App
