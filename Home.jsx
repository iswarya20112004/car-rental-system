import React from 'react'
import { useNavigate } from 'react-router-dom'
import './Home.css'


function Home() {

   const navigate=useNavigate()

  function handleadmin(){
    navigate("/admin")
  }
  function handleuser(){
    navigate("/login")
  }
  
  return (
    
   <>
   <div className='container'>
   <div className='home'>
   <button onClick={handleadmin}>Admin</button>
   <button onClick={handleuser}>User</button>
    </div>
    </div>
   </>
  )
  
  
}

export default Home