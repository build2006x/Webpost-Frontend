import axios from 'axios'
import React from 'react'

export const FecthBlogs = async () => {
    try {
        const  rep = await axios.get("http://127.0.0.1:8000/get_blogs")
        return rep.data
    } catch (error) {
        console.log(error)
    }
}
