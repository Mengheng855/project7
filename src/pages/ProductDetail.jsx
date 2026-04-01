import React, { useEffect, useState } from 'react'
import { data, useParams } from 'react-router-dom'
import { getDataById } from '../api/data'

export default function ProductDetail() {
    const { id }=useParams()
    const [ product,setProduct ]=useState([])
    useEffect(()=>{
        getDataById(id).then(data=>{
            setProduct(data)    
        })
    },[])
  return (
    <div>
        <img src={product.image} alt="" />
    </div>
  )
}
