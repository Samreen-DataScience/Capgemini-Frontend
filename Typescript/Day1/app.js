"use strict";
let price = 799;
let productName = "HeadPhones";
console.log(price);
console.log(productName);
let isAvailable = true;
console.log(isAvailable);
let address;
console.log(address);
let mobileNumber;
mobileNumber = null;
console.log(mobileNumber);
let transactionId;
transactionId = 123456789n;
console.log(transactionId);
let userId;
userId = Symbol("userId");
console.log(userId);
let num1;
num1 = 20n;
let num2;
num2 = 30n;
console.log(num1 + num2);
let rollNos = [101, 102, 103];
console.log(rollNos);
let branches = ["CSE", "ECE", "MECH"];
console.log(branches);
let mixed = [1, "Hello", true, 2, "World", false];
console.log(mixed);
let details = {
    name: "Samreen",
    age: 21,
    address: {
        city: "Hyderabad"
    }
};
console.log(details);
function lateComers(name, rollNo) {
    console.log(name);
    console.log(rollNo);
}
lateComers("Renu", 16);
function bestStudent() {
    return "Samreen and Renu";
}
let prize = bestStudent();
console.log(prize);
let canteen;
canteen = "tea";
canteen = 15;
canteen = true;
canteen = null;
// tuple
let info = ["samreen", 21, false];
console.log(info);
// literals-we can use our custiom values
let sirStatus;
sirStatus = "serious";
console.log(sirStatus);
function sir() {
    console.log("These days sir is very serious");
    // return "I don't know why?"
}
sir();
// let message : unknown;
// message="hello";
// message=45;
// console.log(message.toUpperCase);
let message;
message = "hello";
message = 45;
message = "World";
if (message === "string") {
    console.log(message.toUpperCase);
}
else {
    console.log(message);
}
//=========optional parameters=============
function lunchBreak(time, day) {
    console.log("Lunch time: ", time);
    console.log("Today is: ", day);
}
lunchBreak(1, "wednesday");
//=========default parameter======
function fun(mood = "sleepy") {
    console.log(mood);
}
// fun("hungry")   ----gives more priority than deafult
fun();
// ========Arrow function========
let a = (college, buildingNumber, isCollegeGood) => {
    console.log(college);
    console.log(buildingNumber);
    console.log(isCollegeGood);
    return "Done";
};
a("LPU", 38, false);
