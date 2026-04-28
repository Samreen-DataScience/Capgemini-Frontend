// import React from 'react'
// import { useState } from 'react'

// const App = () => {
//   let [state,setState] = useState("Capgemini")
//   let handleClick=()=>{
//     setState("Google")
//   }
//   return (
//     <div>
//       <h1>Company Name: <b>{state}</b></h1>
//       <button onClick={handleClick}>Change Company</button>
//     </div>
//   )
// }

// export default App



// import React from 'react'
// import { useState } from 'react'


// const App = () => {
//   let [battery,setBattery] = useState(50)
//   let handleCharge=()=>{
//     setBattery(battery-10);
//   }
//   let usePhone=()=>{
//     setBattery(100);
//   }

//   return (
//     <div>
//       <h1>🔋Battery: <b>{battery} %</b></h1>
//       <button style={{margin:"10px"}} onClick={handleCharge}>Charge🪫</button>
//       <button onClick={usePhone}>Use Phone📱</button>
//       {battery <= 20 && <p><b>Turn on power saving mode⚡</b></p>}
//     </div>
//   )
// }

// export default App



// import React, { useState } from 'react'

// const App = () => {
//   let [isSleeping,setisSleeping] = useState(true)
//   let toggle = ()=>{
//     setisSleeping(!isSleeping);
//   }
//   return (
//     <div>
//       <p>{isSleeping?"Sleeping":"Awake"}</p>
//       <button onClick={toggle}>Toggle</button>
//     </div>
//   )
// }

// export default App


// import React, { useState } from 'react'

// const App = () => {
//   let [cricketers,setCricketers] = useState(["Virat","Dhoni","Sachin"])
//   function addCricketer(){
//     setCricketers([...cricketers,"Hardik"]);
//   }
//   return (
//     <div>
//      {cricketers.map((ele,index)=>{
//       return(
//         <ul key={index}>
//         <li>{ele}</li>
//       </ul>
//       )
      
//      })}
//      <button onClick={addCricketer}>Add Cricketer</button>
//     </div>
//   )
// }

// export default App






// import React, { useState } from 'react'

// const App = () => {
//   let [user,setUser] = useState({name: "Samreen",age:20})
//   function increaseAge(){
//     setUser({...user,name:"Saniya",age:user.age+1})
//   }
//   return (
//     <div>
//       <h1>Name: <b>{user.name}</b></h1>
//       <h1>Age: <b>{user.age}</b></h1>
//        <button onClick={increaseAge}>Increase</button>
//     </div>
//   )
// }

// export default App





// import React, { useState } from 'react'

// const App = () => {
//   let [count,setCount] = useState(0)
//   function increaseCount(){
//     setCount(count+1)
//   }
//   function decreaseCount(){
//      if(count > 0){
//       setCount(count-1)
//     }else{
//       alert("Value is 0")
//     }
//   }
//   function resetCount(){
  
//       setCount(0)
  
//   }
//   return (
//     <div>
//       <p>Count Value: <b>{count}</b></p>
//       <button onClick={increaseCount} style={{color:"green"}}>Increase</button>
//       <button onClick={decreaseCount} style={{margin:"10px",color:"red"}}>Decrease</button>
//       <button onClick={resetCount} style={{color:"blue"}}>Reset</button>
//     </div>
//   )
// }

// export default App


import React, { useState } from 'react'

const App = () => {
  let [data,setData] = useState("undefined")  //here it checks falsy and truthy states
  return (
    <div>
      <h1>{data? "Data is present" : "Undefined"}</h1>
    </div>
  )
}

export default App







