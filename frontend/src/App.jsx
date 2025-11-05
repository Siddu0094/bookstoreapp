import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Home from './home/home'

import Courses from './Courses/Courses'
import Signup from './components/Signup'
const App = () => {
  return (
    <div>
  {/* <Home/>
  <Course/> */}
  <Routes>

    <Route path='/' element={<Home/>}/>
    <Route path='/course' element={<Courses/>}/>
    <Route path='/signup' element={<Signup/>}/>
  </Routes>

    </div>
  )
}

export default App
