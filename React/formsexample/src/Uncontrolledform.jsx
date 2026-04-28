// import React, { useRef } from 'react'

// const Uncontrolledform = () => {
//     let nameRef = useRef()
//     function login(e){
//         e.preventDefault()
//         nameRef.current.focus()
//     }
//   return (
//     <div>
//       <form onSubmit={login}>
//         <input type="text" ref={nameRef} placeholder='enter your name' />
//         <br /><br />
//         <input type="text" placeholder='enter your email' />
//         <br /><br />
//         <button>Login</button>
//       </form>
//     </div>
//   )
// }

// export default Uncontrolledform



// import React, { useRef } from 'react'

// const Uncontrolledform = () => {
//     let countRef = useRef(0)
//     let [statecount,setStateCount] = React.useState(0)
//     function handleState(){
//         setStateCount(statecount+1)
//     }
//     function handleRef(){
//         countRef.current++;
//         console.log(countRef.current);
//     }
//   return (
//     <div>
//         <p>CountRef Value: <b>{countRef.current}</b></p>
//         <p>State Count Value: <b>{statecount}</b></p>
//         <button onClick={handleRef}>Update Ref Count</button>
//         <button onClick={handleState}>Update State Count</button>
//     </div>
//   )
// }

// export default Uncontrolledform




import React, { useRef } from 'react'

const Uncontrolledform = () => {
    let nameRef = useRef()
    let emailRef = useRef()
    function submit(e){
        e.preventDefault()
        let name = nameRef.current.value 
        let email = emailRef.current.value 
        console.log("Name: ",name);
        console.log("Email: ",email);

    }
    
    
  return (
    <div>
        <form onSubmit={submit}>
      <input ref={nameRef} type="text" placeholder='Enter your name'/>
      <br /><br />
      <input ref={emailRef} type="text" placeholder='Enter your email'/>
      <br /><br />
      <button>Submit</button>
      </form>
    </div>
  )
}

export default Uncontrolledform
