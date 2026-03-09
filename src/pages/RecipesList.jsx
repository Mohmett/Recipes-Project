import React from 'react'
import { Link } from 'react-router';

const RecipesList = () => {

 // Sample recipe data
 const recipes = [
  {
    id: 1,
    title: 'Classic Chocolate Cake',
    description: 'Rich and moist chocolate cake perfect for any occasion',
    category: 'desserts'
  },
  {
    id: 2,
    title: 'Spaghetti Carbonara',
    description: 'Traditional Italian pasta with creamy egg sauce',
    category: 'dinner'
  },
  {
    id: 3,
    title: 'Greek Salad',
    description: 'Fresh Mediterranean salad with feta cheese',
    category: 'lunch'
  },
  {
    id: 4,
    title: 'Breakfast Smoothie Bowl',
    description: 'Healthy and colorful breakfast bowl',
    category: 'breakfast'
  }
];
  return (
    <div className='max-w-4xl mx-auto flex flex-col gap-3 p-4'>
        <h1 className='text-3xl text-gray-800 font-bold'>All Recipes</h1>
        <div className='flex gap-4'>
            <div className='grid grid-cols-1 md:grid-cols-3 items-center justify-between gap-6'>
                {
                    recipes.map((recipe)=>(
                        <Link to={`/recipes/${recipe.id}`} className='flex flex-col gap-2 shadow-md rounded-xl p-6 items-start'>
                            <h3 className='font-bold text-xl'>{recipe.title}</h3>
                            <p>{recipe.description}</p>
                            <button className='text-pink-500 bg-pink-100 py-1 px-2 rounded-sm '>{recipe.category}</button>
                        </Link>
                    ))
                }
            </div>
        </div>
    </div>
  )
}

export default RecipesList