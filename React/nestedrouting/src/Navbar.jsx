import React from 'react'
import {Link} from "react-router-dom"

const Navbar = () => {
  return (
    <div style={{backgroundColor:"black",display:"flex",padding:"30px",gap:"100px"}}>
      <Link to="/" style={linkStyle}>HOME</Link>
      <Link to="/about" style={linkStyle}>ABOUT</Link>
      <Link to="/contact" style={linkStyle}>CONTACT</Link>
      <Link to="/dashboard" style={linkStyle}>DASHBOARD</Link>
    </div>
  )
}

export default Navbar

let linkStyle = {
    color:"white",
    textDecoration:"none"
}