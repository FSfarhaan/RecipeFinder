import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import SearchR from './pages/Search'
import Pantry from './pages/Pantry'
import Favourites from './pages/Favourites'
import BottomNav from './components/BottomNav'
import RecipeDetails from './pages/RecipeDetails'


function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
        <main className='bg-gray-100 flex-1 min-h-screen'>
          <Routes>
              <Route path='/' element={<Home />} />
              <Route path='/search' element={<SearchR />} />
              <Route path='/pantry' element={<Pantry />} />
              <Route path='/favourites' element={<Favourites />} />
              <Route path='/recipe/:id' element={<RecipeDetails />} />
          </Routes>
        </main>

      <BottomNav /> 
    </BrowserRouter>
  )
}

export default App
