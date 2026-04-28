let count = 0;
let inc = document.getElementById("inc");
let des = document.getElementById("des");
let res = document.getElementById("res");


inc.addEventListener("click",()=>{
    let value = document.getElementById("value");
    count++;
    value.innerText=count;
    
})


des.addEventListener("click",()=>{
    let value = document.getElementById("value");
    if(count > 0){
        count--;
        value.innerText=count;
    }else{
        alert("Invalid");
    }
    
})

res.addEventListener("click",()=>{
    let value = document.getElementById("value");
    count=0;
    value.innerText=count;
    
})