import { Heart, Home, Icon, Package, Search } from 'lucide-react'
import React from 'react'
import { Link, useLocation } from 'react-router-dom'


const BottomNav = () => {
    const location = useLocation();

    const isActive = (path) => {
        return location.pathname === path;
    }

    const navItems = [
        { path: '/', icon: Home, label: "Home"}, 
        { path: '/search', icon: Search, label: "Search"}, 
        { path: '/pantry', icon: Package, label: "Pantry"}, 
        { path: '/favourites', icon: Heart, label: "Favourites"}, 
    ]
  return (
    <nav 
        className='bg-white bottom-0 fixed right-0 left-0 h-16 items-center pt-2' 
    >
        <div className='flex text-black justify-around items-center'>
            {navItems.map(( {path, icon: Icon, label} ) => (
                <Link 
                    key={path} 
                    to={path} 
                    className={`justify-center flex flex-col flex-1 items-center 
                        ${isActive(path) ? "text-red-600" : "text-gray-500"}`}>
                    <Icon className='w-6 h-6'/>
                    <span className='text-sm'>{label}</span>
                </Link>
            ))}
        </div>
        
    </nav>
    // <nav 
    //   className="bg-blue-600 "
    // >
    //   <div className="flex h-16">
    //     {navItems.map(({ path, icon: Icon, label }) => (
    //       <Link
    //         key={path}
    //         to={path}
    //         className={``}
    //         aria-label={label}
    //       >
    //         <Icon className="w-6 h-6" />
    //         <span className="text-xs mt-1">{label}</span>
    //       </Link>
    //     ))}
    //   </div>
    // </nav>
  )
}

export default BottomNav
