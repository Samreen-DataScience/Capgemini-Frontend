// let arr=["Palak","Himani","Naina"]
// arr.push("Poornima")
// console.log(arr);

// arr.pop()
// console.log(arr);

// arr.unshift("Garv")
// console.log(arr);

// arr.shift()
// console.log(arr);



// delete
// let arr=["Palak","Himani","Naina"]
// arr.splice(0,1)
// console.log(arr);

//adding
// let arr=["Palak","Himani","Naina"]
// arr.splice(2,0,"Sambar")

// console.log(arr);


//update
// let arr=["Palak","Himani","Naina"]
// arr.splice(1,1,"Garv 😎")
// console.log(arr);


// function sorry(){
//     for(let i=1;i<=50;i++){
//         console.log("Mother Himani...");
//         console.log("Hello Himani are you there 🤔");
//     }
// }
// sorry()




// forEach method
// let students = ["renu","samreen","poornima"] 
// students.forEach( (person) =>{
//     console.log(`Hello ${person} welcome to the class!`);
// }
// )


// map method
// let numbers = [2,3,4,5,6];
// let result = numbers.map( (ele) => {
//     console.log("This is map method");
//     return ele * 2;
// })
// console.log(result);



// let prices = [100,200,300,400];
// let returnedValue = prices.map( (ele) => {
//     let tax = 30;
//     return ele + 30;
// })
// console.log(returnedValue);



// filter method

// let ages = [20,30,40,50];
// let result2 = ages.filter( (ele) => {
//     return ele > 30;
// })
// console.log(result2);




// let result3 = ages.filter( (ele) => {
//      return ele % 2 == 0;
// })
// console.log(result3);



//reduce method
let numbers = [1,2,3,4,5];
let result = numbers.reduce( (acc,currvalue) =>{
    return acc+currvalue;
}, 10)
console.log(result);
