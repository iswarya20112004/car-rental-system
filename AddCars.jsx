import React, { useState } from 'react'
// import Admindashboard from './Admindashboard'

function AddCars() {
  const [addcar,setaddcar]=useState({
    name:"",
    price:"",
    details:""
  })
  function handlechange(e){
    setaddcar({...addcar,[e.target.name]:e.target.value})

  }
  
    const handleSubmitCar=async ()=>{
      const response=await axios.post("http://127.0.0.1:8000/login",addcar);
      console.log(response.data.data);
       if(response.data.message=="success"){
        alert("success")
      }
  
}

  return (
  
    <>
    {/* <Admindashboard/> */}
    <div>
      <h2>Add Cars</h2>
        <form onSubmit={handleSubmitCar} >
          
            <input type="text" placeholder='Car Name' name='name' onChange={handlechange}/>
            <input type="text" placeholder='Price' name='price' onChange={handlechange}/>
            <input type="file" placeholder='image' name='image' onChange={handlechange}/>
            <input type="text" placeholder='details' name='details' onChange={handlechange}/>
            <button >Add Car</button>
        </form>
    </div>

    </>
  )
}

export default AddCars