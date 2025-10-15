import { Search } from 'lucide-react'
import React from 'react'

const Hero = () => {
  return (
    <div className='bg-red-500 text-white relative'
    style={{ backgroundImage: "url(https://images.unsplash.com/photo-1447078806655-40579c2520d6?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1470)", backgroundPosition: "center", backgroundSize: "cover"}}>

        <div className='absolute bg-red-950/70 w-full h-full'></div>
        <div className='p-4 py-12 relative z-10'>
          <h1 className='text-5xl font-bold mb-4'>RecipeBOX</h1>
          <p className='mb-8 text-lg text-gray-300'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit quo minus voluptatibus asperiores fugit veniam.</p>
          <form className=''>
              <div className='relative flex items-center'>
                  <Search className='absolute text-gray-500 left-3 w-5' />
                  <input className='pl-10 w-full bg-white rounded-lg py-3 px-2 placeholder-gray-500 text-black' type="text" placeholder='Search for recipe' />
              </div>
          </form>
        </div>
    </div>
  )
}

export default Hero
