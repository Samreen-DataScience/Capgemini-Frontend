// import React from 'react'

// const Expressions = () => {
//     // let name = "Samreen";
//     // let Company = "Capgemini"
//     // let age = 2005;
//     // let details = {
//     //     name : "Samreen",
//     //     state : "Telangana"
//     // }
//     // let cities = ["Hyderabad","Chennai","Banglore","Punjab"]
//     // let skills = ["Java","Javascript","Html","Css"]
//     function greeting(){
//         return "Good morning";
        
//     }
//   return (
    
//     // <div>
//     //   <h1>Name: {name}</h1>
//     //   <h1>Company: {Company}</h1>
//     //   <h1>Age: {2026-age}</h1>
//     // </div>
//     // <div>
//     //     <h1>Name: {details.name}</h1>
//     //     <h1>State: {details.state}</h1>
//     // </div>
//     // <div>
//     //     {cities.map((ele,index)=>{
//     //         return(
//     //             <div key={index}>
//     //                 <h1>{ele}</h1>
//     //             </div>
//     //         )
//     //     })}
//     // </div>
//     // <div>
//     //     {skills.map((ele,index)=>{
//     //         return(
//     //             <div key={index}>
//     //                 <h1>{ele}</h1>
//     //             </div>
//     //         )
//     //     })}
//     // </div>
//     <div>
//         {greeting()}
//     </div>
//   )
// }

// export default Expressions



import React from 'react'

const Expressions = () => {
    // let isRaining = true;
    let num1 = 10;
    let num2 = 20;
  return (
    // <div>
    //   {isRaining? <b>Please carry an umberlla</b> : <b>Go to class</b>}
    <div>
        <h1>The sum of {num1} and {num2} is : {num1+num2}</h1>
    </div>
    // </div>
  )
}

export default Expressions

