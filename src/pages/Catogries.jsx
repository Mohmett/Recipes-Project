import React from 'react'
import { Link, NavLink, Outlet } from 'react-router';

 // Sample recipe data
const categories = [
  {
    id: 'breakfast',
    name: 'Breakfast',
    description: 'Start your day right'
  },
  {
    id: 'lunch',
    name: 'Lunch',
    description: 'Midday favorites'
  },
  {
    id: 'dinner',
    name: 'Dinner',
    description: 'Evening meals'
  },
  {
    id: 'desserts',
    name: 'Desserts',
    description: 'Sweet treats'
  }
];
const Catogries = () => {
  return (
    <div className='max-w-4xl mx-auto bg-white flex flex-col bg-white rounded-xl shadow-md p-6'>
    <div className=' p-6'>
      <h1 className='text-2xl font-bold'>Catogries</h1>
      <div className='flex flex-col gap-2 p-4 '>
      {
        categories.map(category=>(
          <NavLink  to={`/catogries/${category.id}`} className="hover:bg-pink-200 p-2 rounded-sm ">
            <h2 className='capitalize text-xl font-semibold'>{category.name}</h2>
            <h3>{category.description}</h3>
          </NavLink>
        ))
      }
      </div>
    </div>
    <Outlet></Outlet>
    </div>
  )
}

export default Catogries