import React, { useState } from 'react'
import Admindashboard from './Admindashboard'
import axios from 'axios'

import './caradd.css'
function CarAdd() {
    const [addcar,setaddcar]=useState({
        name:"",
        price:"",
        details:""
      })
      function handlechange(e){
        setaddcar({...addcar,[e.target.name]:e.target.value})
    
      }
      const handleSubmitCar=async (e)=>{
      e.preventDefault()
        
      const response=await axios.post("http://127.0.0.1:8000/add",addcar);
      console.log(response);
      
      console.log(response.data.data);
       if(response.data.message=="success"){
        alert("success")
      }
  
}

  return (
    
    <>
    <Admindashboard/><div className='back'>
    <div className='caradd'>
      <div className='addcar'>
      <h2>Add Cars</h2>
        <form onSubmit={handleSubmitCar} >
          
            <input type="text" placeholder='Car Name' name='name' onChange={handlechange}/>
            <input type="text" placeholder='Price' name='price' onChange={handlechange}/>
            <input type="file" placeholder='image' name='image' onChange={handlechange}/>
            <input type="text" placeholder='details' name='details' onChange={handlechange}/>
            <button >Add Car</button>
        </form>
    </div>
    </div>
    </div>
    </>
  )
}

export default CarAdd