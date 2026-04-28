import React from 'react'
import { useNavigate } from 'react-router-dom'

const Contact = () => {
    let nav = useNavigate()
    function handleClick(){
        nav("/services")
    }
  return (
    <div>
      <h1>Contact Page</h1>
      <button onClick={handleClick}>Go to Services</button>
    </div>
  )
}

export default Contact
