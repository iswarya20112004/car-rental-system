import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Userdashboard from "./Userdashboard";
import "./selectcar.css";
import car1 from './assets/car1.jpg'
function SelectCar() {
  const location = useLocation();
  const navigate = useNavigate();

  const car = location.state;
  if (!car) {
    return (
      <>
        <Userdashboard />
        <div className="no-data">
          <h2>{car}</h2>
          <button onClick={() => navigate("/view")}>
            Go Back
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <Userdashboard />

      <div className="main-container">
        <div className="selectcar-card">

          <h2>Selected Car</h2>
          <div className="img">
                  <img src={car1} alt="car" />
              </div>

          <h3>{car.name}</h3>

          <p className="price">
            Price: ₹ {car.price}
          </p>
          <br />

          <p className="details">
            {car.details}
          </p>
          <br />

          <button
            className="back-btn"
            onClick={() => navigate("/view")}
          >
          Back
          </button>
          <br />
          <button className="pay-btn"  onClick={() => navigate("/payment", { state: car })}>Pay Now</button>

        </div>
      </div>
    </>
  );
}

export default SelectCar;