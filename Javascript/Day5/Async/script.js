// console.log("Start");
// setTimeout(() => {
//     console.log("After 4sec it will execute");
    
// },4000)
// console.log("End");


// console.log("Welcome to my website");
// setTimeout(() => {
//     console.log("Thank you for visiting my website");
    
// },4000)




// console.log("Welcome to ABHI BUS");
// setTimeout(()=> {
//     console.log("Your Booking is confirmed");
    
// },7000)
// console.log("Your booking is in process");


// SetInterval

// console.log("Start");
// setInterval(() => {
//     console.log("SetInterval example");
//     console.log(("It will keep on executing after the delay time"));
    
    
// },1000)
// console.log("End");

// console.log("Timer Started");
// let count = 0;
// setInterval(() => {
//     count++;
//     console.log("CountDown: ",count);
// },1000)
// console.log("Timer End");


// console.log("Time and date");
// setInterval(()=>{
//     // console.log(new Date());
//     // console.log(new Date().toLocaleTimeString());
//     console.log(new Date().toLocaleDateString());
    
    
    
// },1000)



// console.log("Timer Started");

// setInterval(() => {
//     let count = 0;
//     count++;
//     console.log("CountDown: ",count);
// },1000)
// console.log("Timer End");



//clearTimeout

console.log("Start");
let id = setInterval(() => {
    console.log("Clear Interrval Example");
},3000)
clearTimeout(id)
console.log("End");



// console.log("Timer started");
// let count = 0;
// let id = setInterval(() => {
//     count++;
//     console.log("Countdown: ",count);
//     if(count==5){
//         clearTimeout(id);
//     }   
// },1000)




//==========================promise============================================
console.log("Order placed");
let swiggy = new Promise((resolve,reject) => {
    let isFoodDelivered = false;
    setTimeout(()=>{
        if(isFoodDelivered){
        console.log("Food Delivered");
    }else{
        console.log("Item not available");
    } 
    },4000)
})
//=============================then and catch=================================
// handling promise object
// swiggy.then((value) => {
//     console.log(value);
// })
// .catch((rejectedReason) =>{
//     console.log(rejectedReason);
// })
//=============================Async and Await==============================
// async function handlePromise(){
//     try{
//         let value = await swiggy
//         console.log(value);
//     }catch(error){
//         console.log(error);
        
//     }
// }
// handlePromise();
// console.log("Doing some other work");
 
//advanced promise
// console.log("Customers are waiting for bus");
// let transport = new Promise((resolve,reject)=>{
//     let isBusArrived = false;
//     setTimeout(()=>{
//         if(isBusArrived){
//             resolve({
//                 name : "Orange Travels",
//                 busNo : "KS07123",
//                 busStatus : "Arrived"
//             })
//         }else{
//             reject("Sorry bus delayed.........")
//         }
//     },4000)
// })

// transport.then((message)=>{
//     console.log(message.name);
//     console.log(message.busNo);
//     console.log(message.busStatus);
// })
// .catch((reason)=>{
//     console.log(resaon);
    
// })




// async function handlePromise(){
//     try{
//     let value = await transport;
//     console.log(value);
//     }catch(error){
//         console.log(error);
//     }
// }
// handlePromise();




////===========================To convert JSON to JS=================================
// let classStudents = `{
//     "name":"Samreen",
//     "branch":"CSE",
//     "regno":12213014
// }`
// let jsObject = JSON.parse(classStudents)
// console.log(jsObject.name);
// console.log(jsObject.branch);
// console.log(jsObject.regno);


//================================To convert JS to JSON===================
// let classStudents = {
//     "name":"Samreen",
//     "branch":"CSE",
//     "regno":12213014
// }
// let jsonObject=JSON.stringify(classStudents);
// console.log(jsonObject);



//==========================================Fetch method=================================
//===========================Using then and catch
let promise1 = fetch("https://fakestoreapi.com/products");
promise1.then((response)=>{
    console.log(response);    //response object
    // let promise2 = response.json() 
   console.log(promise2); //again promise
   promise2.then((actualData) => {
    console.log(actualData); //[{},{},{}......]
    //  console.log(actualData[0].price);
    //  console.log(actualData[0].category);
    actualData.forEach((ele,index) => {
        console.log(ele);
        console.log(index);
        // console.log("Price: ",ele.price);
        // console.log("Category: ",ele.category);   
    })
         
   }) 
    
})
.catch((reject)=>{
    console.log(reject);
    
})


//===========================Using Async and Await==============================
// async function handlePromise(){
//     try{
//         let response = await fetch("https://fakestoreapi.com/products");
//         let actualData = await response.json();
//         actualData.forEach((ele,index) => {
//             console.log("Price: ",ele.price);
//             console.log("Category: ",ele.category);   
//             console.log("Description: ",ele.description);
            
//         })
//     } catch (error) {
//         console.log(error);
//     }
// }
// handlePromise();


















