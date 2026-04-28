//===========Array Deconstructing================================
// let fruits = ["mango","banana","apple","orange","guava"]
// let[a,b,c,d,e,f,g,h,i] = fruits
// console.log(d);

// nested array
// let details = ["hedphones","laptop","shirt",[3500,2500,55000,2000],"Shoe"]
// let[a,b,c,[first,second,third,forth],d] = details
// console.log(third);


//===========================Object Deconstructing================================
//nested
let product = {
    item : "Watch",
    price : "5000",
    deatils : {
        locationn : "Hyd",
        warranty : 5
    },
    brand : "fastrack",
    material : "steel"
}
let{item,price,deatils:{locationn,warranty},brand,material} = product
console.log(warranty);



