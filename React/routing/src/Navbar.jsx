// import React from 'react'
// import {Link, NavLink} from 'react-router-dom'

// const Navbar = () => {
//   return (
//     <div style={{backgroundColor:"black",padding:"14px",display:"Flex",gap:"100px"}}>
//       <Link to='/' style={{color:"white",textDecoration:"none"}}>HOME</Link>
//       <Link to='/about' style={{color:"white",textDecoration:"none"}}>ABOUT</Link>
//       <Link to='/contact' style={{color:"white",textDecoration:"none"}}>CONTACT</Link>
//       <Link to='/services' style={{color:"white",textDecoration:"none"}}>SERVICES</Link>
//       <Link to='/login' style={{color:"white",textDecoration:"none"}}>LOGIN</Link>
      
//     </div>
//   )
// }

// export default Navbar




import React from 'react'
import {Link, NavLink} from 'react-router-dom'

const Navbar = () => {
  return (
    <div style={{backgroundColor:"black",padding:"14px",display:"Flex",gap:"100px"}}>
      <NavLink to='/' style={navLinkStyle}>HOME</NavLink>
      <NavLink to='/about' style={navLinkStyle}>ABOUT</NavLink>
      <NavLink to='/contact' style={navLinkStyle}>CONTACT</NavLink>
      <NavLink to='/services' style={navLinkStyle}>SERVICES</NavLink>
      <NavLink to='/login' style={navLinkStyle}>LOGIN</NavLink>
      
    </div>
  )
}

export default Navbar


let navLinkStyle = ({isActive})=>({
    color:isActive ? "yellow" : "white",
    textDecoration:"none"
})
