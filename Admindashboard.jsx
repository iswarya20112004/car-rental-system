import React from 'react'
import { useNavigate } from 'react-router-dom'
import './userdashboard.css'

function Admindashboard() {
  const navigate=useNavigate()
  function dashboard(){
    navigate("/dashboard")
  }
  function addcar(){
    navigate("/caradd")
  }
  function viewbooking(){
    navigate("/viewbooking")
  }
  return (
  <>
  <div className='users'>
    
    <li><a href='' onClick={dashboard}>Dashboard</a></li>
    <li><a href="" onClick={addcar}>Add Car</a></li>
    <li><a href="" onClick={viewbooking}>View All Bookings</a></li>
    <li><a href=""  >View Payment Details</a></li>
    <li><a href="" className='log'>logout</a></li>

  </div>
  </>
  )
}

export default Admindashboard