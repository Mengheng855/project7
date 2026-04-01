import axios from "axios"

const url="http://localhost:3000/products"
export async function getData(){
    const res= await axios.get(url)
    return res.data
}
export async function getDataById(id) {
    const res=await axios.get(`${url}/${id}`)
    return res.data
}