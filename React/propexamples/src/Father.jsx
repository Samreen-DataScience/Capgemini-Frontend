// import React from 'react'
// import Child from './Child'


// const Father = () => {
//   return (
//     <div>
//     <Child LunchBox = "Dosa"  pocketmoney={500}/>
//     </div>
//   )
// }

// export default Father


// import React from 'react'
// import Child from './Child'

// const Father = () => {
//     let address = {
//         college: "LPU",
//         city: "Phagwara",
//         state: "Punjab",
//         pincode : 144411
//     }
//   return (
//     <div>
//       <Child data={address} />
//     </div>
//   )
// }

// export default Father


// import React from 'react'
// import Image from "../src/lpu.png"
// import Child from './Child';

// const Father = () => {
//   return (
//     <div>
//       <Child collegeName="Lovely Professional University" Image={Image}/>
//     </div>
//   )
// }

// export default Father


// import React from 'react'
// import Child from './Child'

// const Father = () => {
//   function LunchBreak(){
//     alert("3hrs to break")
//   }
//   return (
//     <div>
//      <Child bell={LunchBreak}/>
//     </div>
//   )
// }

// export default Father




// import React from 'react'
// import Child from './Child'

// const Father = () => {
//   let trainers = ["Hari","Venkat","Shradha"]
//   return (
//     <div>
//       <Child trainer={trainers}/>
//     </div>
//   )
// }

// export default Father



import React from 'react'
import Child from './Child'

const Father = () => {
  return (
    <div style={{border:"1px solid grey", width:"400px",textAlign:"center",margin:"20px auto"}}>
      <Child trainerName="Hari" ratings="4⭐⭐⭐⭐"/>
      <Child trainerName="Venkat" ratings="5⭐⭐⭐⭐⭐"/>
    </div>
  )
}

export default Father





