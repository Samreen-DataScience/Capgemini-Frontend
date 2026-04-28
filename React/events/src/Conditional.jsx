
// ==========================Login and Logout==========================
// import React, { useState } from 'react'

// const Conditional = () => {
//   let [isLoggedIn,setLoggedIn] = useState(false)
//     function login(){
//         setLoggedIn(true);
//     }
//     function logout(){
//         setLoggedIn(false)
//     }
//   return (
//     <div>
//     {isLoggedIn ? 
//     <div><h1>You have Logged In</h1>
//     <p>You have access to dashboard</p>
//     <button onClick={logout}>Logout</button></div> : 
//     <div>
//         <h1>Please Login</h1>
//         <p>You need to Login</p>
//         <button onClick={login}>Login</button>
//     </div>
//     }

//     </div>
//   )
// }

// export default Conditional



// ==========================Show password and hide password==========================

// import React, { useState } from 'react'

// const Conditional = () => {
//     let [showPassword,setShowPassword] = useState(false)
//     function showOrHide(){
//         setShowPassword(!showPassword)
//     }

//   return (
//     <div>
//       <input type={showPassword?"text":"password"} />
//       <button onClick={showOrHide}>{showPassword?"Hide":"Show"}password</button>
//     </div>
//   )
// }

// export default Conditional


// ==========================Dark and Light Mode====================================
// import React, { useState } from 'react'

// const Conditional = () => {
//     let [darkMode,setdarkMode] = useState(false)
//     function toggle(){
//       setdarkMode(!darkMode)
//     }
//   return (
//     <div style={{backgroundColor: darkMode ? "black" : "white",
//                  color: darkMode ? "white" : "black",
//                  height: "80vh"
//     }}>
//       <h1>{darkMode ?"Dark Mode" : "Light Mode"}</h1>
//       <button onClick={toggle}>Change Theme</button>
//     </div>
//   )
// }

// export default Conditional



// ================================Loading and Loaded================================

import React, { useEffect, useState } from 'react'

const Conditional = () => {
    let [loading,setLoading] = useState(true)
    useEffect(()=>{
        setTimeout(()=>{
            setLoading(false)
        },4000)
    })
  return (
    <div>
      <h1>{loading?"Loading....":"Data Loaded"}</h1>
    </div>
  )
}

export default Conditional


