// import React from 'react'

// const User = (prop) => {
//     let {username} = prop
//   return (
//     <div style={{backgroundColor:"black",display:'flex',color:'white',padding:"25px"}}>
//       <span>Username: <i>{username}</i></span>
//     </div>
//   )
// }

// export default User



import React from 'react'
import { useContext } from 'react'
import samreenContext from './UserContext'

const User = () => {
    let result = useContext(samreenContext)
    
  return (
    <div style={{backgroundColor:"black",display:'flex',color:'white',padding:"25px"}}>
      <span>Username: <i>{result}</i></span>
    </div>
  )
}

export default User
