import React from 'react'
import { NavLink } from 'react-router'

const NavLinks = () => {
  return (
    <nav className='bg-white shadow-sm p-4 mb-6'>
      <div className='max-w-4xl mx-auto flex items-center justify-between'>
      <h1 className='text-2xl font-bold text-pink-600'> 
        <NavLink to="/">Recipe Book</NavLink> </h1>
        <ul className='flex gap-3 text-lg text-gray-700 font-semibold'>
            <NavLink className={({isActive})=>(isActive? "text-pink-600":undefined)} to="/">Home</NavLink>
            <NavLink className={({isActive})=>(isActive? "text-pink-600":undefined)} to="/recipes">Recipes</NavLink>
            <NavLink className={({isActive})=>(isActive? "text-pink-600":undefined)} to="/catogries">Catogries</NavLink>
        </ul>
      </div>


    </nav>
  )
}

export default NavLinks