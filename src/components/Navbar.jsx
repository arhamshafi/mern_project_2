import React from 'react'

function Navbar() {
  return (
    <div className='w-full h-[60px] flex justify-between px-5 items-center bg-blue-900 fixed z-20 top-0 left-0 '>
        <div className='w-[200px] h-full text-white text-5xl text-center pt-1 '>LOGO </div>
        <ul className='flex justify-center capitalize items-center gap-4  '>
            <li className='text-white text-lg  tracking-[1px] font-bold '>home</li>
            <li className='text-white text-lg tracking-[1px] font-bold '>product</li>
            <li className='text-white text-lg tracking-[1px] font-bold '>user info</li>
            <li className='text-white text-lg tracking-[1px] font-bold '>cart</li>
            <li className='text-white text-lg tracking-[1px] font-bold '>wishlist</li>
        </ul>
    </div>
  )
}

export default Navbar