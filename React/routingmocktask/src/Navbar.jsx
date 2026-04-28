import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div style={{ display: 'flex', gap: '80px', padding: '27px', backgroundColor: '#f0f0f0',backgroundColor:"black"}}>
      <Link style={{color:"white",textDecoration:"none",fontSize:"18px"}} to="/">Home</Link>
      <Link style={{color:"white",textDecoration:"none",fontSize:"18px"}} to="/about">About</Link>
      <Link style={{color:"white",textDecoration:"none",fontSize:"18px"}} to="/contact">Contact</Link>
      <Link style={{color:"white",textDecoration:"none",fontSize:"18px"}} to="/dashboard">Dashboard</Link>
      
    </div>
  )
}

export default Navbar
