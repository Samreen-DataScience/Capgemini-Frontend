// import React from 'react'
// import { useEffect } from 'react'
// import { useState } from 'react'

// const App = () => {
//   let [ratings,setRatings] = useState(0)
//   useEffect(()=>{
//     alert("Ratings updated!")
//   },[])  //if we remove dependency array then it will run on every render and if we pass empty array
//   function addClick(){
//     setRatings(ratings+1)
//   }
//   return (
//     <div>
//       <p>Ratings: <b>{ratings}</b></p>
//       <button onClick={addClick}>Add Ratings</button>
//     </div>
//   )
// }

// export default App


// import React from 'react'
// import { useEffect } from 'react'
// import { useState } from 'react'

// const App = () => {
//   let [ratings,setRatings] = useState(0)
//   useEffect(()=>{
//    console.log("Ratings: ",ratings);
   
//   },[ratings])  //if we remove dependency array then it will run on every render and if we pass empty array
//   function addClick(){
//     setRatings(ratings+1)
//   }
//   return (
//     <div>
//       <p>Ratings: <b>{ratings}</b></p>
//       <button onClick={addClick}>Add Ratings</button>
//     </div>
//   )
// }

// export default App



// import React from 'react'
// import { useState, useEffect } from 'react'

// const App = () => {
//   let [timer,setTimer] = useState(10)
//   useEffect(()=>{
//     let id = setInterval(()=>{
//       setTimer((prev)=>{
//         if(prev <= 0){
//           clearInterval(id)
//           return 0
//         }
//         return prev-1
//       })
//     },1000)
//   },[])
//   return (
//     <div style={{textAlign:"center", marginTop:"100px", fontSize:"30px", fontWeight:"bold",backgroundColor:"lightblue", padding:"20px", borderRadius:"10px",border:"2px solid black"}}>
//       <p>Timer expires in {timer} seconds</p>
//     </div>
//   )
// }

// export default App


import React from 'react'
import Regex from './Regex'
// import FormValidation from './FormValidation'
// import ApiCategory from './ApiCategory'
// import ApiIntegration from './ApiIntegration'
// import Fetch from './Fetch'

const App = () => {
  return (
    <div>
      {/* <Fetch/> */}
      {/* <ApiIntegration/> */}
      {/* <ApiCategory/> */}
      {/* <FormValidation/> */}
      <Regex/>
    </div>
  )
}

export default App

