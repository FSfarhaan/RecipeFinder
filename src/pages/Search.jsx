import React, { useEffect, useState } from 'react'
import { Search } from 'lucide-react'
import axios from 'axios';
import RecipeCard from '../components/RecipeCard';

const SearchR = () => {
  const [recipeName, setRecipeName] = useState("");
  const [recipes, setRecipes] = useState([]);
  
  const fetchRecipes = async (e) => {
    e.preventDefault();
    const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${recipeName}`;
    const response = await axios.get(url);
    setRecipes(response.data.meals);
  }

  return (
    <div className='p-4 pt-8'>
      <h2 className='font-bold text-3xl mb-4' >Search Recipes</h2>
      <form onSubmit={fetchRecipes} className='mb-4'>
          <div className='relative flex items-center'>
              <Search className='absolute text-gray-500 left-3 w-5' />
              <input autoFocus className='border border-gray-200 pl-10 w-full bg-white rounded-lg py-3 px-2 placeholder-gray-500 outline-red-600 text-black' type="text" placeholder='Search recipes by name'
              onChange={(e) => setRecipeName(e.target.value)} />
          </div>
      </form>

      {recipes && recipes.length > 0 && <span className=''>Found {recipes.length || 0} Recipes for {recipeName}</span>}

      {!recipes && <span className=''>No item found</span>}

      <div className='mt-4'>
          <div className='grid grid-cols-1 gap-6'>
              {recipes?.length > 0 && recipes.map((recipe, index) => (
                  <div key={index}>
                      <RecipeCard recipe={recipe} />
                  </div>
              ))}
          </div>
      </div>
    </div>
  )
}

export default SearchR
