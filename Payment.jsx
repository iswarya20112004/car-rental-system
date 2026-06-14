import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Userdashboard from "./Userdashboard";
import axios from "axios";              
import "./payment.css";
import car1 from './assets/car1.jpg'

function Payment() {
  const location = useLocation();
  const navigate = useNavigate();

  const car = location.state;

  if (!car) {
    return <h2>No Data</h2>;
  }

  const handlePayment = async () => {
    try {
      await axios.post("http://127.0.0.1:8000/book", car);  

      alert("Payment Successful ");

      navigate("/history");  

    } catch (err) {
      console.log(err);
      alert("Payment Failed ");
    }
  };

  return (
    <>
      <Userdashboard />

      <div className="payment-container">
        <div className="payment-card">
          <h2>Payment</h2>
          <div className="img">
             <img src={car1} alt="car" />
          </div>
          <h3>{car.name}</h3>
          <p>Price: ₹ {car.price}</p>
          <br />
          <button className="pay-btn" onClick={handlePayment}>
            Pay ₹ {car.price}
          </button>
        </div>
      </div>
    </>
  );
}

export default Payment;