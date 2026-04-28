// let obj = {
//     name : "samreen"
// }
// console.log(obj.name);





// let details = {
//     surName : "Mogal",
//     firstName : "Samreen",
//     pinCode : 507182,
//     Salary : "loading",
//     Contact : 9515184912,
//     EmpId : 12213014,
//     Company : "Capgemini",
//     Location : "Hyderabad",
//     "@College" : "LPU",
//     "@1age" : 21,
//     Hobbies : ["sleeping","eating","listening music"],
//     address : {
//         city : "Hyderabad",
//         state : "Telangana",
//         country : "India"
//     }
// }
// details.isPlaced = false;   // adding new key value pair in the object
// delete details.Hobbies;     // deleting the key value pair from the object
// details.Salary = "Not loading";   // updating the value of the key in the object
// console.log(details);
// console.log(details.Company);
// console.log(details.Salary);
// console.log(details["@College"]);
// console.log(details["@1age"]);
// // console.log(details.Hobbies[2]);
// console.log(details.address.city);
// console.log(Object.keys(details));
// console.log(Object.values(details));
// console.log(Object.entries(details));





// task
// let training = {
//     course : "Java full stack",
//     year : "final year",
//     details : {
//         technologies : ["Java" , "SQL" , "JS"],
//         duration : 6,
//         timings : "9-5",
//         SalaryDetails : {
//             Salary : 0,
//             haveHolidays : false,
//             mentalHealth : undefined
//         }
//     }

// }
// console.log(training.details.SalaryDetails.mentalHealth);
// console.log(training.details.technologies[2]);



//Methods => freeze , seal
let emp = {
    name : "Samreen",
    company : "Capgemini",
    salary : "20LPA",
    state : "Telangana"
} 
//  Object.freeze(emp);
//  emp.role="developer";  //cannot add
//  delete emp.company;   //cannot delete
//  emp.salary="50LPA"     //cannot update
//  console.log(emp);



 Object.seal(emp);
 emp.role="developer";    //cannot add
 delete emp.company;      //cannot delete
 emp.salary="50LPA"       //can updated
 console.log(emp);
 





