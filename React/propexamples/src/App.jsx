// import React from 'react'
// import Father from './Father'

// const App = () => {
//   return (
//     <div>
//       <Father/>
//     </div>
//   )
// }

// export default App



// import React from 'react'
// import { useState } from 'react'

// const App = () => {
//   let[count,setCount]=useState(0)

//   return (
//     <div>
//       <h1>Count: {count}</h1>
//         <button onClick={()=>{setCount(count+1)}}> Increment</button>
//         <button onClick={()=>{setCount(count-1)}}>Decrement</button>
//     </div>
//   )
// }

// export default App



// problem with state


import React from 'react'

const App = () => {
    let count = 0;
    function increase(){
        count++;
        console.log(count);
        
    }
  return (
    <div>
      <p>Count value: {count}</p>
      <button onClick={increase()}>Increment</button>
    </div>
  )
}

export default App

