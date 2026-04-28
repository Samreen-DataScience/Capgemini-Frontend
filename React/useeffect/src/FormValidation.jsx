// import React from 'react'
// import { useState } from 'react'

// const FormValidation = () => {
//     let [name,setName] = useState("")
//     let [email,setEmail] = useState("")
//     let [password,setPassword] = useState("")


//     let [nameError,setNameError] = useState("")
//     let [emailError,setEmailError] = useState("")
//     let [passwordError,setPasswordError] = useState("")

//     function handleName(e){
//         setName(e.target.value)
//     }
//     function handleEmail(e){
//         setEmail(e.target.value)
//     }
//     function handlePassword(e){
//         setPassword(e.target.value)
//     }
//     function handleSubmit(e){
//         e.preventDefault()
//         // console.log(name);
//         // console.log(email);
//         // console.log(password);
//         if(name===""){
//             setNameError("Name is required")
//         }
//         if(!email.includes('@')){
//             setEmailError("Type valid email")
//         }
//         if(password.length<6){
//             setPasswordError("Password must be greater than 6 character")
//         }

//         if(name !=="" && email.includes('@') && password.length>=6){
//             alert("Form submitted successfully")
//         }
        

//     }

//   return (
//     <div>
//       <form onSubmit={handleSubmit}>
//         <input type="text" placeholder='Enter your name' value={name} onChange={handleName}/>
//         <p style={{color:'red'}}>{nameError}</p>
//         <br /><br />
//         <input type="text" placeholder='Enter your email' value={email} onChange={handleEmail}/>
//         <p style={{color:'red'}}>{emailError}</p>
//         <br /><br />
//         <input type="text" placeholder='Enter your password' value={password} onChange={handlePassword}/>
//         <p style={{color:'red'}}>{passwordError}</p>
//         <br /><br />
//         <button>Submit</button>
//       </form>
//     </div>
//   )
// }

// export default FormValidation
















import React from 'react'
import { useState } from 'react'

const FormValidation = () => {
    let [name,setName] = useState("")
    let [email,setEmail] = useState("")
    let [password,setPassword] = useState("")


    let [nameError,setNameError] = useState("")
    let [emailError,setEmailError] = useState("")
    let [passwordError,setPasswordError] = useState("")

    function handleName(e){
        let value = e.target.value
        setName(value)
         if(name===""){
            setNameError("Name is required")
        }else{
            setNameError("")
        }
    }
    function handleEmail(e){
        setEmail(e.target.value)
        if(!email.includes('@')){
            setEmailError("Type valid email")
        }else{
            setEmailError("")
        }
    }
    function handlePassword(e){
        setPassword(e.target.value)
        if(password.length<6){
            setPasswordError("Password must be greater than 6 character")
        } else{
            setPasswordError("")
        }  
    }
    function handleSubmit(e){
        e.preventDefault()
        // console.log(name);
        // console.log(email);
        // console.log(password);
        if(name !=="" && email.includes('@') && password.length>=6){
            alert("Form submitted successfully")
        }else{
            alert("Please fill the form correctly")
        }
        

    }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder='Enter your name' value={name} onChange={handleName}/>
        <p style={{color:'red'}}>{nameError}</p>
        <br /><br />
        <input type="text" placeholder='Enter your email' value={email} onChange={handleEmail}/>
        <p style={{color:'red'}}>{emailError}</p>
        <br /><br />
        <input type="text" placeholder='Enter your password' value={password} onChange={handlePassword}/>
        <p style={{color:'red'}}>{passwordError}</p>
        <br /><br />
        <button>Submit</button>
      </form>
    </div>
  )
}

export default FormValidation
