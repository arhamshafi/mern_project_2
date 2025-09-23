import React, { useState } from 'react'
import { Link } from "react-router-dom"
import { useAuth } from '../context/Auth_context'

function Register() {

    const {  loading , error , sign_up  } = useAuth()
    const [formData, setformData] = useState({ name: "", email: "", password: "" })

    const form_handler = (e) =>{
        const {name , value} = e.target
        setformData( { ...formData , [name]:value })
    }


    return (
        <div className='w-full pt-[40px] min-h-screen flex bg-gray-100 justify-center items-center select-none '>
            <div className="w-[30%] h-max pb-10 rounded-xl bg-white shadow-2xl ">
                <p className='text-2xl text-blue-900 font-bold text-center pt-5 tracking-[2px] '>Sign In</p>
                <input type="name" className='w-[80%] h-[40px] rounded-lg bg-gray-100 outline-none px-3 mx-auto block mt-10 ' placeholder='Name' name='name' value={formData.name} onChange={form_handler} />
                <input type="email" className='w-[80%] h-[40px] rounded-lg bg-gray-100 outline-none px-3 mx-auto block mt-5 ' placeholder='E-Mail' name='email' value={formData.email} onChange={form_handler} />
                <input type="password" className='w-[80%] h-[40px] rounded-lg bg-gray-100 outline-none px-3 mx-auto block mt-5 ' placeholder='Password' name='password' value={formData.password} onChange={form_handler} />
                <p className='text-center mt-5 text-black/40 text-sm  '>Already Have Account ?  <Link to={"/login"} className='underline hover:text-black ' > Sign In </Link> </p>
                <button className='w-[70%] h-[40px] shadow-lg block mx-auto mt-5 rounded-lg bg-blue-800 text-white' onClick={()=>sign_up( formData.name , formData.email , formData.password )}  >Sign Up</button>
            </div>
        </div>
    )
}

export default Register