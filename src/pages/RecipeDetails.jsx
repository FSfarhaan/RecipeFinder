import axios from 'axios';
import { ChevronLeft, ExternalLink, Heart, Medal } from 'lucide-react';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const RecipeDetails = () => {
  const { id } = useParams();
  const [details, setDetails] = useState({})
  const [ingredients, setIngredients] = useState([]);

  useEffect(() => {
    const fetchRecipeById = async () => {
      const url = `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
      const response = await axios.get(url);
      setDetails(response.data.meals[0]);
      parseIngredients(response.data.meals)
    }
    fetchRecipeById();
  }, []);

  const parseIngredients = (recipe) => {
    
    console.log(recipe);
    let ingArr = [];
    for(let i = 1; i <= 20; i++) {
      let ing = recipe[0]["strIngredient"+ i];
      let measure = recipe[0]["strMeasure"+i];
      if(ing && measure) {
        let string = `${ing} - ${measure}`
        ingArr.push(string);
      }
    }
    console.log(ingArr);

    setIngredients(ingArr);
  }

  const getYouTubeEmbedUrl = (url) => {
    const videoId = url.split('v=')[1];
    return `https://www.youtube.com/embed/${videoId}`;
  };

  return (
    <div className='pb-12 p-4 bg-gray-100'>
      <div className='flex items-center mb-8'>
        <ChevronLeft />
        <span>Go back</span>
      </div>

      
      {details && <div className='rounded-xl mb-6'>
        <img className='w-full h-64 object-center object-fill rounded-2xl mb-4' 
        src={details.strMealThumb} alt="" />

        <div className='flex justify-between items-center mb-4'>
          <div>
            <h2 className='font-bold text-2xl text-black' >{details.strMeal}</h2>
            <span>{details.strArea} Cuisine</span>
          </div>
          <Heart />
        </div>

        {/* Ingredients  */}
        <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Ingredients</h2>
          <ul className="space-y-2">
            {ingredients.map((item, index) => (
              <li key={index} className="flex items-start space-x-3">
                <span className="text-rose-600 mt-1">•</span>
                <span className="flex-1 text-gray-700">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Instructions */}
        <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Instructions</h2>
          <div className="prose prose-gray max-w-none">
            {details?.strInstructions?.split('\n').map((paragraph, index) => (
              paragraph.trim() && (
                <p key={index} className="mb-4 text-gray-700 leading-relaxed">
                  {paragraph}
                </p>
              )
            ))}
          </div>
        </div>

        {/* YouTube Video */}
        {details.strYoutube && (
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Video Tutorial</h2>
            <div className="aspect-video">
              <iframe
                src={getYouTubeEmbedUrl(details.strYoutube)}
                title={`${details.strMeal} video tutorial`}
                className="w-full h-full rounded-lg"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <a
              href={details.strYoutube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 mt-4 text-rose-600 hover:text-rose-700 transition-colors"
            >
              <span>Watch on YouTube</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        )}
            
      </div>}

    </div>
  )
}

export default RecipeDetails
