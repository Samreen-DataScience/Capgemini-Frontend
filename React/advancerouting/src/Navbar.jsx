import React from 'react'
import {Link,Outlet} from "react-router-dom"

const Navbar = () => {
  return (
    <div style={{display:"flex",flexDirection:"column"}}> 
      <div style={{backgroundColor:"purple",gap:"24px",padding:"15px",display:"flex"}}>
      <Link style={{textDecoration:"none",color:'white'}} to="/">Home</Link>
      <Link style={{textDecoration:"none",color:'white'}} to="about">About</Link>
      <Link style={{textDecoration:"none",color:'white'}} to="contact">Contact</Link>
      <Link style={{textDecoration:"none",color:'white'}} to="services">Services</Link>
      <Link style={{textDecoration:"none",color:'white'}} to="dashboard">Dashboard</Link>
      </div>
      <div>
        <Outlet></Outlet>
      </div>
    </div>
  )
}

export default Navbar
