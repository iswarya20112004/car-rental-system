import React from 'react'
import Car from './data.json'
import './viewcar.css'
import Userdashboard from './Userdashboard'
import car1 from './assets/car1.jpg'
import car2 from './assets/car2.jpg'
import car3 from './assets/car3.jpg'
import car4 from './assets/car4.jpg'
import car5 from './assets/car5.jpg'
import car6 from './assets/car6.jpg'
import car7 from './assets/car7.jpg'
import car8 from './assets/car8.jpg'
function Viewcars() {
  const image={
    car1:car1,
    car2:car2,
    car3:car3,
    car4:car4,
    car5:car5,
    car6:car6,
    car7:car7,
    car8:car8,
    

  }
  return (
    <>
    <Userdashboard/>
   <div className="contain">
    {Car.map((car)=>(
      <div className="product" key={car.id}>
    <div className="img">
        <img src={image[car.img]} alt="car" />
    </div>
    <div className="details">
        <h3>{car.name}</h3>
    <p>price Rs:{car.price}</p>
    
    </div>
    <button className='btn'>Select</button>
   </div>
    ))}

   </div>
    </>
  )
}

export default Viewcars