import React, { useEffect, useState } from 'react'
import Admindashboard from './Admindashboard'
import axios from 'axios'
import './dashboard.css'

function Dashboard() {

  const [data, setData] = useState({
    cars: 0,
    bookings: 0,
    users: 0
  })

  
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:8000/dashboard")
        setData(res.data)
      } catch (err) {
        console.log(err)
      }
    }

    fetchData()
  }, [])

  return (
    <>
      <Admindashboard/>

      <div className='admindb'>

        <div className='db1'>
          <h3>Total Cars</h3>
          <p>{data.cars}</p>
        </div>

        <div className='db2'>
          <h3>Total Bookings</h3>
          <p>{data.bookings}</p>
        </div>

        <div className='db3'>
          <h3>Total Users</h3>
          <p>{data.users}</p>
        </div>

      </div>
    </>
  )
}

export default Dashboard