import React from 'react'
import virat from "../src/virat.png"

const Section = () => {
  return (
    <div style={{border:"2px solid black",height:"520px",fontSize:"20px",textAlign:"center"}}>
      <img style={{height:"240px",paddingLeft:"50px",paddingTop:"30px"}} src={virat} alt="Virat Kohli" />
      <br />
      <p><u>Name: </u>Virat Kohli</p>
      <p><u>Role: </u>Batsman</p>
      <p><u>Country: </u>India</p>
      <p><u>Spouse: </u>Anushka Sharma</p>

    </div>
  )
}

export default Section
