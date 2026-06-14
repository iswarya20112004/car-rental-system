import React, { useState } from 'react'
import './login.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Login() {
     const [login,setlogin]=useState({
      email:"",
      password:""
     })
     const navigate=useNavigate()
     const handlelogin=async ()=>{
      const response=await axios.post("http://127.0.0.1:8000/login",login);
      if(response.data.message=="success"){
        navigate("/userdashboard")
      }
      else{
        alert("you are not register")
        navigate("/register")
      }
    
     }
     
     function handlechange(e){
      setlogin({...login,[e.target.name]:e.target.value})
     }
     function handlepassword(){
      navigate("/password")
     }
  return (
    <>
    <div className="containers">
    <div className='login'>
    <h1>Login Page</h1>
    <input type="email" placeholder='email id' name='email' onChange={handlechange}/><br />
    <input type="text" name="password" placeholder='password' onChange={handlechange}/>
    <p onClick={handlepassword}>forgot password?</p>
    <button onClick={handlelogin}>login</button>

    </div>
    </div>
    </>
  )
}

export default Login