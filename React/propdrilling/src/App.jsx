// import React from 'react'
// import Navbar from './Navbar'

// const App = () => {
//   let username = "Samreen";
//   return (
//     <div>
//       <Navbar username={username}/>
//     </div>
//   )
// }

// export default App




import React from 'react'
import Navbar from './Navbar'
import samreenContext from './UserContext';

const App = () => {
  let username = "Samreen";
  return (
    <div>
     <samreenContext.Provider value={username}>
      <Navbar/>
     </samreenContext.Provider>
    </div>
  )
}

export default App
