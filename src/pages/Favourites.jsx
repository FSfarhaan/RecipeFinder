import React, { useEffect, useState } from 'react'
import RecipeCard from '../components/RecipeCard';

const Favourites = () => {
  const [favRecipes, setFavRecipes] = useState([]);

  useEffect(() => {

  }, []);

  return (
    <div className='p-4 pt-8'>
      <h2 className='font-bold text-3xl mb-4' >My   Favourites</h2>
      <div className='mt-4'>
          <div className='grid grid-cols-1 gap-6'>
              {favRecipes?.length > 0 && favRecipes.map((recipe, index) => (
                  <div key={index}>
                      <RecipeCard recipe={recipe} />
                  </div>
              ))}
          </div>
      </div>
    </div>
  )
}

export default Favourites
