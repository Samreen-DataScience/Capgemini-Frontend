import React from 'react'
import { useNavigate } from 'react-router-dom'

const Services = () => {
    let nav = useNavigate()
    function handleClick(){
        nav("/login")
    }
  return (
    <div>
      <h1>Services Page</h1>
      <button onClick={handleClick}>Go to Login</button>
    </div>
  )
}

export default Services
