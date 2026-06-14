import React, { useState } from 'react'
import './register.css'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
function Register() {
     const [value,setvalue]=useState({
        username: '',
        password: '',
        email: '',
    })
    const navigate=useNavigate()
    const handlechange = (e) => {
    setvalue({ ...value, [e.target.name]: e.target.value });
  }

  const handlesubmit = async () => {
    try {
      const response = await axios.post("http://127.0.0.1:8000/item",value)
      if(response.data.message==="success"){
        navigate("/login")
      }
    }
    catch (error) {
      console.log("failed to fetch api", error);
    }
  }
  return (
     <>
     <div className="containers">
     <div className='register'>
     <h1>Register Page</h1>
    <input type="text" placeholder='username' name='username' onChange={handlechange}/><br />
    <input type="password" name="password" placeholder='password' onChange={handlechange}/><br />
    <input type="email" placeholder='email id' name='email' onChange={handlechange}/><br />
    
    <button onClick={handlesubmit}>submit</button>
    </div>
    </div>
    </>
    
  )
}

export default Register