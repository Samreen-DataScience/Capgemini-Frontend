// // 1=>use state=array of 2 objects 1,itemname,2.price,3.imag3
// // button buy now 
// import React, { useState } from 'react'
// import Biryani from "../src/biryani.png"
// import Pizza from "../src/pizza.png"
// import IceCream from "../src/icecream.png"
// import Burger from "../src/burger.png"


// const App = () => {
//    let [product, setProduct] = useState([
//       {
//         image : Biryani,
//          name : "Biryani",
//          price: 200,
//       },
//       {
//         image : Pizza,
//         name : "Pizza",
//         price: 300,
//       },
//       {
//         image : IceCream,
//         name : "Ice Cream",
//         price: 100,
//       },
//       {
//         image : Burger,
//         name : "Burger",
//         price: 150,
//       }
//     ])
//   return (
//     // <div  style={{textAlign:"center",padding:"20px",margin:"20px"}}>
//     //   <h1 >My Food App</h1>
//     //   <div style={{display:"flex", gap:"10px",padding:"10px"}}>
//     //   <img id='biryani' style={{height:"150px"}} src={Biryani} alt="Biryani" />
      
      
//     //   <img id='pizza' style={{height:"150px"}} src={Pizza} alt="Pizza" />
     
  
//     //   <img id='icecream' style={{height:"150px", width:"150px"}} src={IceCream} alt="Ice Cream" />
     
       
//     //   <img id='burger' style={{height:"150px", width:"150px"}} src={Burger} alt="Burger" />
    
    
//     // </div>
//     // <div style={{display:"flex"}}>
//     //   <p>Item: {product[0].name}</p>
//     //   <p>Price: ${product[0].price}</p>
//     //   <button>Buy Now</button>
//     //   <p>Item: {product[1].name}</p>
//     //   <p>Price: ${product[1].price}</p>
//     //   <button>Buy Now</button>
//     //   <p>Item: {product[2].name}</p>
//     //   <p>Price: ${product[2].price}</p>
//     //   <button>Buy Now</button>
//     //   <p>Item: {product[3].name}</p>
//     //   <p>Price: ${product[3].price}</p>
//     //   <button>Buy Now</button>
//     // </div>

      
//     // </div>

//     <div style={{textAlign:"center",padding:"20px",margin:"20px",display:"flex", gap:"40px",padding:"10px",backgroundColor:"lightgray",borderRadius:"10px",height:"300px",alignItems:"center",justifyContent:"center",width:"50%",marginLeft:"auto",marginRight:"auto"}}>
//       {product.map((item,index) => (
//         <div key={index} style={{display:"flex", flexDirection:"column", alignItems:"center", gap:"10px", backgroundColor:"#fff", padding:"20px", borderRadius:"10px", boxShadow:"0 4px 8px rgba(0, 0, 0, 0.1)"}}>
//           <img style={{height:"150px", width:"150px"}} src={item.image} alt={item.name} />
//           <p>Item: {item.name}</p>
//           <p>Price: ${item.price}</p>
//           <button>Buy Now</button>
//         </div>
        
//       ))  }
//     </div>
//   )
// }

// export default App

// Task 2
import React, { useState } from 'react'

const App = () => {
    let [user, setUser] = useState([
        {
            username: "Samreen",
            usercity: "Hyderabad",
            useraccountnumber: "123456789",
            bankType: "SBI"
        },
        {
            username: "Saniya",
            usercity: "Mumbai",
            useraccountnumber: "987654321",
            bankType: "HDFC"
        }
    ]);
    function addUser() {
        const newUser = {
            username: "Aisha",
            usercity: "Delhi",
            useraccountnumber: "456789123",
            bankType: "ICICI"
        };
        setUser([...user, newUser]);
    }
  return (
    <div>
      <h1>User List</h1>
      <ul>
        {user.map((u, index) => (
          <li key={index}>
            {u.username} - {u.usercity} - {u.useraccountnumber} - {u.bankType}
          </li>
        ))}
      </ul>
      <button onClick={addUser}>Add User</button>
    </div>
  )
}

export default App
