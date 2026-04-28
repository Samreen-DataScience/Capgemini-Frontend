import React from 'react'
import {Link,Outlet} from "react-router-dom"

const Dashboard = () => {
  return (
    <div style={{height:"85vh",display:"flex",gap:"10px"}}>
      <div style={{backgroundColor:"#eee",padding:"20px",textAlign:"center",display:"flex",flexDirection:"column",gap:"30px"}}>
        <h1><i>DashBoard</i></h1>
        <Link  to="users" style={linkStyle}>USERS</Link>
        <Link to="settings" style={linkStyle}>SETTINGS</Link>
      </div>
      
      <div style={{backgroundColor:"lightgreen",padding:"20px",flex:"1"}}>
        <h1><i>Dashboard Content</i></h1>
        <Outlet/>
      </div>
    </div>
  )
}

export default Dashboard


let linkStyle = {
    color : "black",
    textDecoration:"none"
}
