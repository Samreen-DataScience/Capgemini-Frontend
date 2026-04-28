// import React from 'react'

// const Child = (prop) => {
//     // console.log(prop);
//     // console.log(prop.LunchBox);
//     let {LunchBox,pocketmoney} = prop;
//     console.log(LunchBox);
    
    
    
    
//   return (
//     <div>
//         <h1>Your father brought LunchBox for you: {LunchBox}</h1>
//          <h1>My father gave: {pocketmoney}</h1>
//     </div>
//   )
// }

// export default Child



// import React from 'react'

// const Child = (prop) => {
//     // console.log(prop);
//     console.log(prop.data);
//     let actualData = prop.data;
//     console.log(actualData);
//     console.log(actualData.city);
//     let {college,city,state,pincode} = actualData
//     console.log(city);

//   return (
//     <div>
//       <p>College: <b>{college}</b></p>
//       <p>City: <b>{city}</b></p>
//       <p>State: <b>{state}</b></p>
//       <p>Pincode: <b>{pincode}</b></p>
//     </div>
//   )
// }

// export default Child

// import React from 'react'

// const Child = (prop) => {
//     console.log(prop);
//     let {collegeName,Image} = prop;
//     console.log(collegeName);
    
    
//   return (
//     <div style={{backgroundColor:"skyblue",textAlign:"center",height:"500px",padding:"5px"}}>
//       <p>College Name: <b>{collegeName}</b>
//        <br />
//        <br />
//       <b> <u style={{color:"black"}}>{collegeName}</u></b>
//       <p>Here is your college ⬇️</p></p>
     
//       <img width={450} src={Image} alt="" />
//     </div>
//   )
// }

// export default Child


// import React from 'react'

// const Child = (prop) => {
//   console.log(prop);
//   let {bell} = prop;
//   console.log(bell);
  
  
//   return (
//     <div>
//       <button onClick={bell}>Click</button>
//     </div>
//   )
// }

// export default Child


// import React from 'react'

// const Child = (prop) => {
//   console.log(prop);
//   let {trainer} = prop;
//   console.log(trainer);
  
  
//   return (
//     <div>
//       {trainer.map((ele,index)=>{
//         return(
//           <ul key={index}>
//             <li>Trainers: <b>{ele}</b></li>
//           </ul>
//         )

//       })}
//     </div>
//   )
// }

// export default Child


import React from 'react'

const Child = (prop) => {
  console.log(prop);
  let {trainerName,ratings} = prop
  console.log(trainerName);
  
  
  return (
    <div style={{backgroundColor:"black",color:"white",padding:"13px"}}>
      <h1>Trainer Name: <b>{trainerName}</b></h1>
      <p>Ratings: <b>{ratings}</b></p>
      <hr />
    </div>
  )
}

export default Child



