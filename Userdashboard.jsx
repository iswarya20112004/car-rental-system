import React from 'react'
import { useNavigate } from 'react-router-dom'
import './userdashboard.css'

function Userdashboard() {
  const navigate=useNavigate()
  function viewcars(){
    navigate("/view")
  }
  function selectcar(){
    navigate("/selectcar")
  }
  function payment(){
    navigate("./payment")
  }
 
  return (
    <>
    <div className='users'>
    
    <li><a href='' onClick={viewcars}>View Available Cars</a></li>
    <li><a href="" onClick={selectcar}>Select Car</a></li>
    <li><a href="" onClick={payment}>Payment Method</a></li>
    <li><a href="" >View Booking History</a></li>
    <li><a href="" className='log'>logout</a></li>

  </div>
    </>
  )
}

export default Userdashboard