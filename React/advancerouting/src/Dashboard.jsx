import React from 'react'
import { Outlet,Link } from 'react-router-dom'

const Dashboard = () => {
  return (
    <div style={{display:"flex",gap:"25px",padding:"30px"}}>
      <div style={{display:"flex",flexDirection:"column",gap:"18px",backgroundColor:"green",width:"50px",padding:"25px"}}>
     <Link style={{color:"white"}} to="courses">Courses</Link>
      <Link style={{color:"white"}} to="users">Users</Link>
      </div>
      <div style={{backgroundColor:"purple",color:'white',padding:"80px"}}>
        <Outlet></Outlet>
      </div>
    </div>
  )
}

export default Dashboard
