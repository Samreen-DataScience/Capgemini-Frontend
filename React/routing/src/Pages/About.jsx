import React from 'react'
import { useNavigate } from 'react-router-dom'

const About = () => {
    let nav = useNavigate()
    function handleClick(){
        nav("/contact")
    }
  return (
    <div>
      <h1>About Page</h1>
      <button onClick={handleClick}>Go to Contact</button>
    </div>
  )
}

export default About
