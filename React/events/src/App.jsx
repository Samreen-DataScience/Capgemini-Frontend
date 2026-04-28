// import React from 'react'

// const App = () => {
//   // function greetings(){
//   //   alert("Hey.....!!!! ,Good Morning.....")
//   // }
//   function sayHello(student){
//     alert(`Hello ${student}`)
//   }
//   return (
//     <div>
//       {/* <button onClick={greetings}>Click</button> */}
//       {/* =====instead of creating a function separately we can use inline =========*/}
//       {/* <button onClick={()=>{alert("Hey.....!!!! ,Good Morning.....")}}>Click</button> */}
//       {/* =======if we want to parameters and arguments in function */}
//       {/* <button onClick={()=>{
//         sayHello("Samreen")
//       }}>sayHello</button> */}
//     </div>
//   )
// }

// export default App


// ==============Onchange========================================
// import React, { useState } from 'react'

// const App = () => {
//   let [name,setName] = useState("")
//   let [mail,setMail] = useState("")
//   function handleName(e){
//     console.log(e.target.value);
    
//     setName(e.target.value)
//   }
//   function handleMail(e){
//     setMail(e.target.value)
//   }
//   return (
//     <div>
//       <h1>Name: <b>{name}</b></h1>
//       <input type="text" onChange={handleName} placeholder='Type here' />
//       <br /><br />
//       <h1>Email: <b>{mail}</b></h1>
//       <input type="email" onChange={handleMail} placeholder='Enter your mail'  />
//     </div>
//   )
// }

// export default App


// =========================onSubmit=================
// import React, { useState } from 'react'

// const App = () => {
//   let [name,setName] = useState("")
//   let [mail,setEmail] = useState("")

//   function handleOnSubmit(e){
//     e.preventDefault()
//     console.log("Name: " ,e.target[0].value);
//     console.log("Email: ", e.target[1].value);

    
//     alert("Form Submitted")
//     setName("")
//     setEmail("")
//   }

//   function handleName(e){
//     setName(e.target.value)
    
//   }
//   function handleEmail(e){
//     setEmail(e.target.value)
//   }
  
//   return (
//     <div>
//       <form onSubmit={handleOnSubmit}>
//         <input type="text" value={name} onChange={handleName} placeholder='Enter your name'/>
//         <h1>Name: <b>{name}</b></h1>
//         <br /><br />
//         <input type="text" value={mail} onChange={handleEmail} placeholder='Enter your mail'/>
//         <h1>Email: <b>{mail}</b></h1>
//         <br /><br />
//         <button>Submit</button>
//       </form>
//     </div>
//   )
// }

// export default App



// import React from 'react'

// const App = () => {
//   function handleKeyDown(e){
//     console.log("Key Down: ",e.key);
    
//   }
//   return (
//     <div>
//       <input type="text" onKeyDown={handleKeyDown} />
//     </div>
//   )
// }

// export default App



// import React from 'react'

// const App = () => {
//   function stop(e){
//     e.preventDefault()
//   }
//   return (
//     <div>
//       <a href="https://youtube.com" onClick={stop}>Go to YouTube</a>
//     </div>
//   )
// }

// export default App





// import React, { useState } from 'react'

// const App = () => {
//   let [colour,setColour] = useState("grey")
//   function handleMouse(){
//     setColour("orange");
//   }
//   function handleLeave(){
//     setColour("Blue")
//   }
//   return (
//     <div style={{border:"2px solid black",height:"200px",width:"200px", backgroundColor: colour}} onMouseOver={handleMouse} onMouseLeave={handleLeave}>

   
//     </div>
//   )
// }

// export default App


import React from 'react'
import Conditional from './Conditional'

const App = () => {
  return (
    <div>
      <Conditional/>
    </div>
  )
}

export default App






         