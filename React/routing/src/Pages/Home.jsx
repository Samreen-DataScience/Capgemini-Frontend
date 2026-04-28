import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
   let nav =  useNavigate()
    function handleClick(){
        nav("/about")
    }
  return (
    <div>
      <h1>Home Page</h1>
      <button onClick={handleClick}>Go to About</button>
    </div>
  )
}

export default Home
