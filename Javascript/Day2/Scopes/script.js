// Global Scope
// var a = 10;
// let b = 20;
// const c = 30;
// console.log(a);
// console.log(b);
// console.log(c);


// function f1(){
//     console.log(a);
//     console.log(b);
//     console.log(c);
// }
// f1();

// if(true){
//     console.log(a);
//     console.log(b);
//     console.log(c);
// }

// console.log(a);
// console.log(b);
// console.log(c);


// Local Scope



// function f1(){
//     var a = 10;
//     let b = 20;
//     const c = 30;
//     console.log(a);
//     console.log(b);
//     console.log(c);
// }
// f1();
// if(true){
//     console.log(a);
//     console.log(b);
//     console.log(c);
// }

// console.log(a);
// console.log(b);
// console.log(c);


// Block Scope
if(true){
    var a = 10;
    let b = 20;
    const c = 30;
    console.log(a);
    console.log(b);
    console.log(c);
}
console.log(a);    //we get 10,20,30,10 as output becoz var is a global level varibale 
console.log(b);
console.log(c);
