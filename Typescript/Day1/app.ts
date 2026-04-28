let price:number = 799;
let productName:string = "HeadPhones";
console.log(price);
console.log(productName);


let isAvailable:boolean = true;
console.log(isAvailable);


let address: undefined;
console.log(address);


let mobileNumber:null;
mobileNumber = null;
console.log(mobileNumber);


let transactionId: bigint;
transactionId = 123456789n;
console.log(transactionId);

let userId: symbol;
userId = Symbol("userId");
console.log(userId);


let num1:bigint;
num1 = 20n;
let num2:bigint;
num2 = 30n;
console.log(num1+num2);

let rollNos : number[] = [101, 102, 103];
console.log(rollNos);

let branches : string[] = ["CSE", "ECE", "MECH"];
console.log(branches);

let mixed: (number | string | boolean)[] = [1, "Hello", true, 2, "World", false];
console.log(mixed);

let details : {
    name : string,
    age  : number,
    address : {
        city: string
    }
}={
    name : "Samreen",
    age : 21,
    address : {
        city : "Hyderabad"
    }
}
console.log(details);



function lateComers(name:string,rollNo:number){
console.log(name);
console.log(rollNo);
}
lateComers("Renu",16);

function bestStudent():string{
   return "Samreen and Renu"
}
let prize = bestStudent()
console.log(prize);



let canteen : any;
canteen="tea"
canteen=15
canteen=true
canteen=null



// tuple

let info:[name:string,age:number,isEmployed:boolean]=["samreen",21,false]
console.log(info);

// literals-we can use our custiom values
let sirStatus:"calm" | "serious"
sirStatus="serious"
console.log(sirStatus);


function sir():void{
    console.log("These days sir is very serious");
    // return "I don't know why?"
}
sir();



// let message : unknown;
// message="hello";
// message=45;
// console.log(message.toUpperCase);


let message : unknown;
message="hello";
message=45;
message="World";
if(message==="string"){
    console.log(message.toUpperCase);
}else{
    console.log(message);
    
}


//=========optional parameters=============
function lunchBreak(time:number,day?:string){
    console.log("Lunch time: ",time);
    console.log("Today is: ",day);
}
lunchBreak(1,"wednesday");

//=========default parameter======
function fun(mood:string="sleepy"){
console.log(mood);
}
// fun("hungry")   ----gives more priority than deafult
fun()



// ========Arrow function========
let a = (college:string,buildingNumber:number,isCollegeGood:boolean):string =>{
    console.log(college);
    console.log(buildingNumber);
    console.log(isCollegeGood);
    return "Done"
}
a("LPU",38,false)





