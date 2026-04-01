import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'
import { IoIosMenu } from "react-icons/io";
import { RxCross1 } from "react-icons/rx";
import { IoCartOutline } from "react-icons/io5";

export default function Navbar() {
    const [open, setOpen] = useState(false)
    return (
        <div className='h-[60px] bg-green-800 px-5 flex justify-between '>
            <div className='w-[50px]'>
                <img src={logo} className='h-full' alt="" />
            </div>
            <div className='hidden lg:flex space-x-10 items-center text-2xl text-white '>
                <Link className='hover:underline' to={"/"}>Home</Link>
                <Link className='hover:underline' to={"/product"}>Product</Link>
                <Link className='hover:underline' to={"/about"}>About</Link>
            </div>
            <Link to={"/cart"} className='hidden text-white text-2xl lg:flex items-center space-x-3'>
                <IoCartOutline />
            </Link>
            <div className='lg:hidden fixed top-4 right-5 text-3xl flex items-center text-white' onClick={() => setOpen(true)}>
                <IoIosMenu />
            </div>
            {
                open &&
                <div>
                    <div className='fixed inset-0 bg-black/40' onClick={()=>setOpen(false)}>

                    </div>
                </div>
            }
            {/* mobile */}
                <div className={`fixed top-0 text-white right-0 pr-0 z-50  w-64 h-full bg-green-700 transform transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}>
                    <div className='p-4 flex justify-between items-center border-b-[1px] border-gray-700'>
                        <h2 className='text-2xl'>Menu</h2>
                        <div className='' onClick={() => setOpen(false)}>
                            <RxCross1 />
                        </div>
                    </div>
                    <div className='text-2xl p-4  flex flex-col gap-4'>
                        <Link onClick={() => setOpen(false)} className='hover:underline' to={"/"}>Home</Link>
                        <Link onClick={() => setOpen(false)} className='hover:underline' to={"/product"}>Product</Link>
                        <Link onClick={() => setOpen(false)} className='hover:underline' to={"/about"}>About</Link>
                    </div>
                </div>
        </div>
    )
}
