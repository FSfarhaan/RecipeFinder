import React, { useEffect, useState } from 'react'
import axios from "axios";
import { ChevronRight } from 'lucide-react';
import RecipeCard from './RecipeCard';

const Categories = () => {

    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("Chicken");
    const [visibleCount, setVisibleCount] = useState(6);
    const [recipes, setRecipes] = useState([]);


    useEffect(() => {
        const url = "https://www.themealdb.com/api/json/v1/1/categories.php"
        const getData = async () => {
            const response = await axios.get(url);
            setCategories(response.data.categories);
        }
        getData();
    }, []);

    useEffect(() => {
        const url = `https://www.themealdb.com/api/json/v1/1/filter.php?c=${selectedCategory}`
        const getRecipes = async () => {
            const response = await axios.get(url);
            setRecipes(response.data.meals)
        }
        getRecipes();   
    }, [selectedCategory]);

  return (
    <div className='p-4 bg-gray-100 pb-28'>
        <div className='flex justify-between w-full mb-4 items-center mt-4'>
            <h2 className='font-bold text-3xl'>Categories</h2>
            <button className='flex items-center text-red-600'>
                <span onClick={() => setVisibleCount((count) => count == 6 ? categories.length : 6)}
                >{visibleCount > 6 ? "Show less" : "Show all"}</span>
                <ChevronRight />
            </button>
        </div>

        <div className='grid grid-cols-3 gap-4 rounded-3xl'>
            {categories.length > 0 && categories.slice(0, visibleCount).map((category) => (
                <button key={category.idCategory} className={`p-4 rounded-lg flex items-center justify-center flex-col space-y-2
                ${selectedCategory === category.strCategory ? "bg-red-500 text-white" : "bg-white"}`}
                onClick={() => setSelectedCategory(category.strCategory)}>
                    <img src={category.strCategoryThumb} alt="" />
                    <span className='text-xs font-semibold'>{category.strCategory}</span>
                </button>
                ))}
        </div>

        <div className='mt-4'>
            <h2 className='font-bold text-3xl mb-4 mt-12'>{selectedCategory}</h2>
            <div className='grid grid-cols-1 gap-6'>
                {recipes.map((recipe, index) => (
                    <div key={index}>
                        <RecipeCard recipe={recipe} />
                    </div>
                ))}
            </div>
        </div>
    </div>
  )
}

export default Categories
