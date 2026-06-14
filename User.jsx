import React from 'react'
import { useNavigate } from 'react-router-dom'
import './user.css'

function User() {
    const navigate=useNavigate()
  return (
    <>
    <div className='user'>
    <h1>User Page</h1>
    <button onClick={()=>navigate("/login")}>login</button><br /><br />
    <button onClick={()=>navigate("/register")}>register</button><br />
    <a onClick={()=>navigate("/password")}>forget password</a>
    </div>
    </>
  )
}

export default User