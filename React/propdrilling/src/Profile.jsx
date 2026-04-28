import React from 'react'
import User from './User'

const Profile = (prop) => {
    let {username} = prop
  return (
    <div>
      <div style={{backgroundColor:"grey",display:"flex",gap:"120px",paddingLeft:"25px"}}>
      <h1>Home</h1>
      <h1>About</h1>
      <h1>Contact</h1>
      <User username={username}/>
      </div>

    </div>
  )
}

export default Profile
