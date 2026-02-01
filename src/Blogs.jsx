import React, { useEffect, useState } from 'react'
import './Blogs.css'
import axios from 'axios'
import {useNavigate } from 'react-router-dom'
import Update from './Update'

const Blogs = () => {

  const [data,set_data] = useState([])
  const navigate = useNavigate()

  const nav_update = (up_id) =>{
    navigate('/update',{state:{id:up_id}})
  }

  const fecth_blogs = async ()=>{
    try {
    let  repsone =  await axios.get("http://127.0.0.1:8000/get_blogs")
    set_data(repsone.data)
    } catch (error) {
      console.log(error)
    }
  }

  const deletePost = async (del_id) =>{
    console.log(del_id)
    try {
    await axios.delete(`http://127.0.0.1:8000/delete/${del_id}`)
    fecth_blogs();
    } catch (error) {
      console.log(error)
    } 
 
  } 

  useEffect(()=>{
  fecth_blogs()
  },[])

  return (
    <div className='home_page'>
    {data.length > 0 ? data.map((item,id)=>{
     return(
        <div id='get_request' className='get_items' key={item.ids}>
            <span  className='content' >
            <h1>id : {id}</h1>
            <h3>UserName : {item.username}</h3>
            <h3>title : {item.title}</h3>
            <p>description : {item.description}</p>
            </span>
            <span   className='buttons'>
            <button className='update' onClick={()=>nav_update(item.ids)}>update</button>
            <button className='delete' type="submit" onClick={()=> deletePost(item.ids)}>delete</button>
            </span>
         </div>
     )}) :<li  className='empty' style={{textTransform:'capitalize',color:'white',marginTop:'50px'}}>no thoughts are here</li>}
    </div>
  )
}

export default Blogs