import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './admin.css'

function Admin() {
  const navigate=useNavigate()
  const [value,setvalue]=useState({
    name:"",
    password:""
  })
  function handlechange(e){
    setvalue({...value,[e.target.name]:e.target.value})
  }
  function handlelogin(){
  if(value.name=="ishu"&&value.password==1234){
    navigate("/admindashboard") 
  }
  else{
    alert("invalid username or password")
  }
  }

  return (
    <><div className='containers'>
    <div className="admin">
      <h1>Admin Page</h1>
      <input type="text" placeholder='username' name='name' onChange={handlechange}/>
      <input type="text" placeholder='password' name='password' onChange={handlechange} />
      <button onClick={handlelogin}>login</button>
    </div>
    </div>
    </>
  )
}

export default Admin