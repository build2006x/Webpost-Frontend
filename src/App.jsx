import React, { useState } from 'react'
import './App.css'
import { Link,BrowserRouter, Routes, Route } from 'react-router'
import Home from './Home'
import Blogs from './Blogs'
import Post from './Post'
import './Blogs.css'
import Update from './Update'

const App = () => {
 
  const [open,set_open] = useState(false)

  const toggle_button = () =>{
    set_open(!open)
  }

  return (
  <BrowserRouter>
      <img src='main-menu.png' onClick={toggle_button} className='hamburger'></img>
      <nav className={`nav_bar ${open ? "show":"closed"}`}>
          <img alt='img' src='close_cross.png' onClick={toggle_button} className='close'></img>
          <img alt='image' src='pour.png' className='menubar'></img>
          <Link to='/Home'><p>Home</p></Link>
          <Link to='/Blogs'><p>Blogs</p></Link>
          <Link to='/Post'><p>Add posts</p></Link>
          <Link to='/Update'></Link>
      </nav>
      <br></br>
      <br></br>
      <br></br>
      <Routes>
        <Route path='/Home' element={<Home />} ></Route>
        <Route path='/Blogs' element={<Blogs />} ></Route>
        <Route path='/Post' element={<Post />} ></Route>
        <Route path='/Update' element={<Update />} ></Route>
      </Routes> 
  </BrowserRouter>
  )
}

export default App