import React, { useEffect, useState } from "react";
import axios from "axios";
import Admindashboard from "./Admindashboard";
import "./viewbooking.css";

function ViewBooking() {

  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:8000/history");
        setData(res.data.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchBookings();
  }, []);

  return (
    <>
      <Admindashboard />

      <div className="booking-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Car Name</th>
              <th>Price</th>
              <th>Details</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>₹ {item.price}</td>
                <td>{item.details}</td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </>
  );
}

export default ViewBooking;