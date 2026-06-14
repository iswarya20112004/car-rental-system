import React from 'react'
import Admin from './Admin'
import { Route, Routes } from 'react-router-dom'
import Home from './Home'
import User from './User'
import Login from './Login'
import Register from './Register'
import Password from './Password'
import View from './View'
import Admindashboard from './Admindashboard'
import Dashboard from './Dashboard'
// import AddCars from './AddCars'
import Userdashboard from './Userdashboard'
import SelectCar from './SelectCar'
import CarAdd from './CarAdd'
import Payment from './Payment'
import History from './History'
import ViewBooking from './ViewBooking'


function App() {
  return (
    <>
    
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path="/admin" element={<Admin/>}/>
      <Route path="/user" element={<User/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="/password" element={<Password/>}/>
      <Route path='/view' element={<View/>}/>
      <Route path='/selectcar' element={<SelectCar/>}/>
      <Route path='/admindashboard' element={<Admindashboard/>}/>
      <Route  path='/dashboard' element={<Dashboard/>}/>
      <Route  path='/caradd' element={<CarAdd/>}/>
      <Route  path='/payment' element={<Payment/>}/>
      <Route  path='/history' element={<History/>}/>
      <Route  path='/viewbooking' element={<ViewBooking/>}/>
      <Route  path='/userdashboard' element={<Userdashboard/>}/>
    </Routes>
    </>
  )
}

export default App