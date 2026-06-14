// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import Userdashboard from "./Userdashboard";
// import './viewcar.css'

// function ViewCar() {

//   const [car, setcar] = useState([]);
//   const [selectedCar, setSelectedCar] = useState(null);
//   const fetchCars = async () => {
//     const res = await axios.get("http://127.0.0.1:8000/view");
//     setcar(res.data.data);
//   };

//   useEffect(() => {
//     fetchCars();
//   }, []);

//   return (
//     <>
//       <Userdashboard/>

//       <div className="contain">
//         {car.map((item) => (
//           <div className="product" key={item.id}>

//            <div className="img">
        
//            </div>
            
//             <div className="details">
//               <h3>{item.name}</h3>
//               <p>Price Rs: {item.price}</p>
//               <p>{item.details}</p>
//             </div>

//             <button className="btn" onClick={() => setSelectedCar(car)}>Select</button>

//           </div>
//         ))}
//       </div>
//     </>
//   );
// }

// export default ViewCar;
import React, { useEffect, useState } from "react";
import axios from "axios";
import './viewcar.css'
import car1 from './assets/car1.jpg'
import Userdashboard from "./Userdashboard";
import { useNavigate } from "react-router-dom";

function ViewCar() {
  const [cars, setcars] = useState([]);
  const navigate = useNavigate();

  
  useEffect(() => {
    const fetchCars = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:8000/view");
        setcars(res.data.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchCars();
  }, []);

  return (
    <>
      <Userdashboard />

      <div className="contain">
        
        {cars.map((car) => (
          <div className="product" key={car.id}>
            <div className="img">
        <img src={car1} alt="car" />
    </div>
            <div className="details">
              <h3>{car.name}</h3>
              <p>Price Rs: {car.price}</p>
              <p>{car.details}</p>
            </div>

    
            <button
              className="btn"
              onClick={() => navigate("/selectcar", { state: car })}
            >
              Select
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

export default ViewCar;