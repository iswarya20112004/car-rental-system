import React, { useEffect, useState } from "react";
import axios from "axios";
import Userdashboard from "./Userdashboard";
import "./history.css";

function History() {
  const [data, setdata] = useState([]);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:8000/history");
        setdata(res.data.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchHistory();
  }, []);

  return (
    <>
      <Userdashboard />

      <div className="history-container">
        <h2>Booking History</h2>

        {data.length === 0 ? (
          <p>No bookings yet</p>
        ) : (
          data.map((item) => (
            <div className="history-card" key={item.id}>
              <h3>{item.name}</h3>
              <p>Price: ₹ {item.price}</p>
              <p>{item.details}</p>
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default History;