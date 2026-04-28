import React from 'react'

const NavBar = () => {
  return (
    <div style={{backgroundColor:"darkgreen",height:"40px",textAlign:"center",paddingTop:"15px"}}>
      <a style={{color:"white",textDecoration:"none",margin:"20px",padding:"20px",fontWeight:'bold',fontSize:"20px"}} href="">Home</a>
      <a style={{color:"white",textDecoration:"none",margin:"20px",padding:"20px",fontWeight:'bold',fontSize:"20px"}} href="">About</a>
      <a style={{color:"white",textDecoration:"none",margin:"20px",padding:"20px",fontWeight:'bold',fontSize:"20px"}} href="">Contact</a>
      <a style={{color:"white",textDecoration:"none",margin:"20px",padding:"20px",fontWeight:'bold',fontSize:"20px"}} href="">Login</a>
    </div>
  )
}

export default NavBar
