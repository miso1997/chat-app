import React from 'react'
import { useAuthStore } from '../store/useAuthStore'// ✅ Correct path from components/Navbar.jsx to store/useAuthStore.js




const Navbar = () => {
      const {logout,authUser} = useAuthStore()
    
  return (
    <header className=''>
      <div className='container mx-auto px-4 h-16'>
        <div className='flex items-center justify-between h-full'>
            
        </div>
      </div>
    </header>
  )
}

export default Navbar
