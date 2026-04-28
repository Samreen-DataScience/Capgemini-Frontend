// import React from 'react'
// import Profile from './Profile'

// const Navbar = (prop) => {
//     let {username} = prop
//   return (
//     <div style={{border:"2px solid black",backgroundColor:"#eee",display:"flex",justifyContent:"space-between",paddingLeft:"10px"}}>
//       <h1>Welcome User....</h1>
//       <Profile username={username}/>
//     </div>
//   )
// }

// export default Navbar







import React from 'react'
import Profile from './Profile'

const Navbar = () => {
    // let {username} = prop
  return (
    <div style={{border:"2px solid black",backgroundColor:"#eee",display:"flex",justifyContent:"space-between",paddingLeft:"10px"}}>
      <h1>My Website......</h1>
      <Profile/>
    </div>
  )
}

export default Navbar







