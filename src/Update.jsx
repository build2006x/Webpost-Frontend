import { useEffect, useState } from 'react'
import './Update.css'
import axios from 'axios'
import { useLocation, useNavigate } from 'react-router-dom'

const Update = () => {

  const [find_id,set_id] = useState(0)
  const [title_post,set_title] = useState('')
  const [user,set_user] = useState('')
  const [des,set_des] = useState('')
  const location = useLocation()
  let id = 0
  const blog_nav = useNavigate()

  useEffect(()=>{
  id =  location.state.id || {}
  if(id){
    set_id(id)
  }
   },[id])


  const update_data =  async (event) =>{
         event.preventDefault()
         try{
          axios.put(`http://127.0.0.1:8000/update/${find_id}`,{username:user,title:title_post,description:des})
          blog_nav('/Blogs')
         } catch (error) {
           console.log(error.message)
         }
  }


  return (
     <form onSubmit={update_data} className='update_area'>
        <h1 style={{color:'white'}}> rechange your thoughts</h1>
        <h3>title</h3>
        <input type='text' required  onChange={(e)=> set_title(e.target.value)}></input>
        <h3>username</h3>
        <input type='text' required  onChange={(e)=> set_user(e.target.value)}></input>
        <h3>description</h3>
        <textarea maxLength="50" className='add'  required onChange={(e)=> set_des(e.target.value)}></textarea>
        <br></br>
        <br></br>
        <br></br> 
        <button className='update_button'type="submit">update the data</button>
    </form>
  )
}

export default Update