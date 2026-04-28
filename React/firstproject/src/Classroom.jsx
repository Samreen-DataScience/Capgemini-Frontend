import React from 'react'
import Trainer from './Trainer'
import Duller from './Duller'
import Topper from './Topper'

const Classroom = () => {
  return (
    <div style={{color:'white',backgroundColor:'purple',height:'300px',width:'400px',padding:'10px',textAlign:'center'}}>
      <h1>906A CSE Class Room</h1>
      <Trainer></Trainer>
      <Duller></Duller>
      <Topper></Topper>
    </div>
  )
}

export default Classroom
