import React, { use, useState } from 'react'
import './Post.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import './Blogs'

const Post = () => {

  const [heading,set_heading] = useState('')
  const [user,set_username] = useState('')
  const [des,set_des] = useState('')  
  const blog_nav = useNavigate()

  const post_data = async (event) =>{
    event.preventDefault()
    try {
          await axios.post("http://127.0.0.1:8000/newpost",{username:user,title:heading,description:des})  
          fecth_blogs()  
    } catch (error) {
          console.log(error.message)
    }
  }

  function blog_navigate(){
    blog_nav('/Blogs')
  }

  return (
    <form onSubmit={post_data} className='post_area'>
        <h1 style={{color:'white'}}> add you thought here...//</h1>
        <h3>title</h3>
        <input type='text'  onChange={(e)=> set_heading(e.target.value)}></input>
        <h3>username</h3>
        <input type='text'  onChange={(e)=> set_username(e.target.value)}></input>
        <h3>description</h3>
        <textarea maxLength="50" className='add' onChange={(e)=> set_des(e.target.value)} ></textarea>
        <br></br>
        <br></br>
        <br></br>
        <button className='post_button' type="submit" onClick={blog_navigate}>post the data</button>
    </form>
  )
}

export default Post