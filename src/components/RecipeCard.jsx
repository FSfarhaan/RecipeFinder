import React from 'react'
import { Link } from "react-router-dom";

const RecipeCard = ({recipe}) => {
  return (
    <Link to={`/recipe/${recipe.idMeal}`} className='w-full bg-white rounded-2xl'>
      <div className='h-40 overflow-hidden rounded-t-2xl'>
        <img src={recipe.strMealThumb} className='w-full h-auto object-cover' alt="" />
      </div>
      <div className='p-4'>
        <span className='font-semibold'>{recipe.strMeal}</span>
      </div>
    </Link>
  )
}

export default RecipeCard
