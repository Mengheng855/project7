import React, { useEffect, useState } from 'react'
import { getData } from '../api/data'
import { data, NavLink } from 'react-router-dom'

export default function Product() {
  const [product,setProduct]=useState([])
  useEffect(()=>{
    getData().then(data=>{
      setProduct(data)
    })
  },[])
  const addToCart=(item)=>{
    let cart=[]
    cart=JSON.parse(localStorage.getItem("cart")) || []
    let exists=cart.find(p=>p.id===item.id)
    if(exists){
      exists.stock+=1
    }else{
      cart.push({...item,stock:1})
    }
    localStorage.setItem("cart",JSON.stringify(cart))
    alert("added successfully");
  }
  return (
    <div className='mt-5 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 px-5'>
      {
        product.map((value)=>(
          <div className='md:h-[400px] sm:h-[300px] border border-black/70 rounded-2xl overflow-hidden'>
            <NavLink to={`/product/${value.id}`}>
              <img src={value.image} className='w-[100%] h-[80%]' alt="" />
            </NavLink>
            <span className='md:text-2xl sm:text-[2px] md:font-medium md:p-4'>{value.name}</span>
            <button onClick={()=>addToCart(value)} className='px-4 py-2 rounded-xl border border-black hover:bg-black hover:text-white'>Add To Cart</button>
          </div>
        ))
      }
    </div>
  )
}
