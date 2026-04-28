//Inline
// function handleClick(){
//     let h1 = document.querySelector("h1");
//     h1.innerText = "React";
// }

//using DOM
// let btn = document.getElementById("btn")
// btn.onclick=()=>{
//     let h1 = document.querySelector("h1");
//     h1.innerText="HTML";
// }



// addEventListerner
// let btn = document.getElementById("btn")
// btn.addEventListener("click",() => {
//     let h1 = document.querySelector("h1");
//     h1.innerText="CSS";
// })



// function f1(){
//     console.log("First"); 
// }
// function f2(){
//     console.log("Second"); 
// }


// let btn = document.getElementById("btn")
// btn.addEventListener("click",()=>{
//     console.log("First");
    
// })
// btn.addEventListener("click",()=>{
//     console.log("second");
    
// })


// let input = document.querySelector("input")
// input.addEventListener("input",()=>{
//     let h2 = document.getElementById("h2");
//     h2.innerText=input.value;
// })




// =====================onsubmit=========================
// let form = document.getElementById("submit")
// form.addEventListener("submit",(e)=>{
//     e.preventDefault()
//     let inputValue = document.getElementById("name").value;
//     if(inputValue==""){
//         alert("Field should not be empty");
//     }else{
//          console.log("Form Submitted: ",inputValue);
//     }
//     document.getElementById("name").value=""   //if we dont use this it will not remove the text which we typed in input
    
// })



//=================MouseOver==================================
// let btn = document.querySelector("button")
// btn.addEventListener("mouseover",()=>{
//     let body = document.body
//     body.style.backgroundColor="Purple"
//     body.style.color="White"
// })
//===================MouseOut=========================
// btn.addEventListener("mouseout",()=>{
//     let body = document.body
//     body.style.backgroundColor="brown"
//     body.style.color="White"
// })


// let input = document.getElementById("username");
// let msg = document.getElementById("msg");

// input.addEventListener("focus", () => {
//   input.style.border = "2px solid green";
//   msg.innerText = "Input field is focused";
// });

// input.addEventListener("blur", () => {
//   input.style.border = "2px solid red";
//   if (input.value.trim() === "") {
//     msg.innerText = "Field is empty, please fill it out.";
//   } else {
//     msg.innerText = "Looks good";
//   }
// });



// let h1 = document.querySelector("h1")
// h1.classList.add("heading")
// h1.classList.remove("heading")

let div = document.getElementById("box")
let button = document.querySelector("button")
button.addEventListener("click",()=>{
  div.classList.toggle("lpu ")
})

