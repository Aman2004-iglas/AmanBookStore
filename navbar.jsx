import React from 'react'

const Navbar = () => {
  return (
    <div className='w-full flex justify-between h-16 items-center bg-gray-200 shadow px-5'>

<div className="w-[10%] h-full flex gap-6 list-none items-center logo ">
    <h1>BookStore</h1>
</div>
<div className="w-[50%] h-full">
    <ul className='w-full h-full flex gap-6 list-none items-center justify-center'>
        <li className='cursor-pointer text-amber-900 hover:text-blue-500'>Home</li>
        <li className='cursor-pointer text-amber-900 hover:text-blue-500'>About</li>
        <li className='cursor-pointer text-amber-900 hover:text-blue-500'>Services</li>
        <li className='cursor-pointer text-amber-900 hover:text-blue-500'>Contact</li>
    </ul>
</div>
<div className="w-[20%] h-full flex justify-end items-center login">
    <button className='px-4 py-2 bg-gray-500 text-white rounded hover:bg-blue-600 login'>Login</button>
</div>

    </div>
  )
}

export default Navbar