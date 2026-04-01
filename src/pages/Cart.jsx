import { useEffect, useState } from "react"

export default function Cart() {
    const [cart,setCart]=useState([])
    useEffect(()=>{ 
        let data=JSON.parse(localStorage.getItem("cart")) || []
        setCart(data); 
    },[])
  return (
    <div>
        {
            cart.map((value)=>(
                <div>
                    <img src={value.image} alt="" />
                </div>
            ))
        }
    </div>
  )
}
