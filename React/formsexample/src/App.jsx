// import React, { useState } from 'react'

// const App = () => {
//   let [name,setName] = useState("")
//   function handleName(e){
//     console.log(e);
//     setName(e.target.value)
    
//   }
//   return (
//     <div>
//       <form>
//         <input type="text" placeholder='Type here.....' value={name} onChange={handleName} />
//         <p>Name: <b>{name}</b></p>
//       </form>
//     </div>
//   )
// }

// export default App


//====================textArea========================
// import React, { useState } from 'react'

// const App = () => {
//   let [message,setMessage] = useState("")
//   function handletextArea(e){
//     setMessage(e.target.value)
//   }
//   return (
//     <div>
//       <textarea value={message} onChange={handletextArea}></textarea>
//       <p>Message: {message}</p>
//     </div>
//   )
// }

// export default App


// ==================Drop Down===========================
// import React, { useState } from 'react'

// const App = () => {
//   let [item,setItem] = useState("")
//   function handleDropDown(e){
//     setItem(e.target.value)
//   }
//   return (
//     <div>
//       <select value={item} onChange={handleDropDown}>
//         <option value="">Select Item</option>
//         <option value="Dairy Milk">Dairy Milk 🍫</option>
//         <option value="Milk Bar">Milky Bar 🍫</option>
//         <option value="Fuse">Fuse 🍫</option>
//         <option value="5 star">5 Star🌟</option>
//       </select>
//       <p>Seleted Item: <b>{item}</b></p>
//     </div>
//   )
// }

// export default App



// ==================TASK=======================
// import React, { useState } from 'react'

// const App = () => {
//   let [name,setName] = useState("")
//   let [email,setEmail] = useState("")
//   let [password,setPassword] = useState("")
//   let [address,setAddress] = useState("")
//   let [location,setLocation] = useState("")
//   let [submit,setSubmit] = useState("")
//   function handleName(e){
//     setName(e.target.value)
//   }
//   function handleEmail(e){
//     setEmail(e.target.value)
//   }
//   function handlePassword(e){
//     setPassword(e.target.value)
//   }
//   function handleAddress(e){
//     setAddress(e.target.value)
//   }
//   function handleLocation(e){
//     setLocation(e.target.value)
//   }
//   function handleSubmit(e){
//     e.preventDefault()
//     console.log(e.target[0].value)
//     console.log(e.target[1].value)
//     console.log(e.target[2].value)
//     console.log(e.target[3].value)
//     console.log(e.target[4].value)
//     setName("")
//     setEmail("")
//     setPassword("")
//     setAddress("")
//     setLocation("")

//   }
//   return (
//     <div>
//       <form onSubmit={handleSubmit}>
//         <label htmlFor="name">Name: </label>
//         <input type="text" value={name} id="name" placeholder='Enter your name' onChange={handleName}/>
//         <br /><br />
//         <label htmlFor="email">Email: </label>
//         <input type="text" value={email} id='email' placeholder='Enter your email' onChange={handleEmail}/>
//         <br /><br />
//         <label htmlFor="password">Password: </label>
//         <input type="text" value={password} id="password" placeholder='enter your password' onChange={handlePassword}/>
//         <br /><br />
//         <label htmlFor="address">Address: </label>
//         <textarea value={address} id="address" placeholder='enter your address' onChange={handleAddress}></textarea>
//         <br /><br />
//         <select value={location} onChange={handleLocation}>
//           <option value="">Select City</option>
//           <option value="hyd">Hyderabad</option>
//           <option value="banglore">Banglore</option>
//           <option value="Chennai">Chennai</option>
//         </select>
//         <br /><br />
//         <button>Submit</button>

//       </form>
//     </div>
//   )
// }

// export default App




//======================================== CheckBox=======================
// import React, { useState } from 'react'

// const App = () => {
//   let [checked,setChecked] = useState(false)
//   function handleCheckBox(e){
//     console.log(e);
    
//     setChecked(e.target.checked)
//   }

//   return (
//     <div>
//       <input type="checkbox" checked={checked} onChange={handleCheckBox}/>3 years Bond
//     </div>
//   )
// }

// export default App


// =============================Radio============================
// import React, { useState } from 'react'

// const App = () => {
//   let [gender,setGender] = useState("")
//   function handleRadio(e){
//     setGender(e.target.value)
//   }
//   return (
//     <div>
//       <input type="radio" value="male" checked={gender==="male"} onChange={handleRadio} />male
//       <input type="radio" value="female" checked={gender==="female"} onChange={handleRadio}/>female
//     </div>
//   )
// }

// export default App



// ================================Multiple Value=========================
// import React, { useState } from 'react'

// const App = () => {
//   let [hobbies,setHobbies] = useState([])
//   function handleRadio(e){
//     // setHobbies([...hobbies,e.target.value])  //here we are applying condition becoz it is selecting every checkbox and if we unselect it also its showing in UI
//     let value = e.target.value
//     let checked = e.target.checked
//     if(checked){
//       setHobbies([...hobbies," ",e.target.value])
//     }else{
//       setHobbies(hobbies.filter((ele,index)=>{
//         return ele!==value
//       }))
//     }
//   }
//   return (
//     <div>
//       <input type="checkbox" value="FootBall" onChange={handleRadio} />FootBall
//       <input type="checkBox" value="BasketBall" onChange={handleRadio}/>Basket Ball
//       <input type="checkBox" value="Chess" onChange={handleRadio} />Chess



//       <p>Hobbies: <b>{hobbies}</b></p>
//     </div>
//   )
// }

// export default App

import React from 'react'
import Uncontrolledform from './Uncontrolledform'
// import Forms from './Forms'
// import Task from './Task'
// import Task2 from './Task2'

const App = () => {
  return (
    <div>
      {/* <Forms/> */}
      <Uncontrolledform/>
      {/* <Task/> */}
      {/* <Task2/> */}
    </div>
  )
}

export default App

