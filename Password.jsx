import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import './password.css'
function Password() {
  const [data,setdata]=useState({
    email:"",
    new_password:"",
    confirm_password:""
  })
  const navigate=useNavigate()
  function handlechange(e){
    setdata({ ...data, [e.target.name]: e.target.value })
  }

  const handlesubmit = async () => {
    try {

      const response = await axios.put(
        "http://127.0.0.1:8000/forgotpassword",
        data
      )

      if(response.data.message==="Success"){
        navigate("/login")
      } else {
        alert(response.data.message)
      }

    } catch(error){
      console.log("error", error)
    }
  }


  return (
  <>
  <div className="containers">
    <div className="password">
      
     <input type="email" placeholder='email id' name='email' onChange={handlechange}/>
    <input type="text" placeholder='current password' name='new_password' onChange={handlechange}/>
    <input type="text" placeholder='confirm password' name='confirm password' onChange={handlechange} />
    <button onClick={handlesubmit}>submit</button>
    </div>
  </div>
    </>
  )
}

export default Password