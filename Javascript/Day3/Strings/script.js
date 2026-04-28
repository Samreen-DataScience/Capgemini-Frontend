// let card = "4949";
// console.log(card.padStart(8,"X"));


let card = "4949";
console.log(card.padEnd(8,"X"));


// let message=`Student 
// are 
// Good 😍`;
// console.log(message);


// let college="LPU 💓";
// let message=`${college} college students are Good `
// console.log(message);

// let message="Hello"
//      message[4]="l"
//      console.log(message);


//STRING METHODS
//length
// let city="Phagwara";
// console.log(city.length);

//case conversion
// console.log(city.toUpperCase());
// console.log(city.toLowerCase());


//finding methods
// let city="Phagwara👨🏿‍🤝‍👨🏿  ";
// console.log(city.indexOf("a"));
// console.log(city.includes("P"));
// console.log(city.startsWith("p"));
// console.log(city.endsWith("a"));

// console.log(city.repeat(3));
// document.writeln(city.repeat(3))

// let msg="Hello palak dont speak"
// console.log(msg);
// console.log(msg.replace("palak","Himani"));

// let msg="aba"
// console.log(msg.replaceAll("a","x"))


// let message="Hello Palak and Himani dont be serious...";
// console.log(message.split(" "));


// let subject="JavaScript";
// console.log(subject.slice(0,4));
// console.log(subject.slice(4,2));
// console.log(subject.slice(2,4));
// console.log(subject.slice(-6,-8));

// let subject="JavaScript";
// console.log(subject.substring(0,4));
// console.log(subject.substring(-6,-3));


// let msg="Hello"
// console.log(msg);

// let msg1="   Haiiii   "
// // console.log(msg1);
// console.log(msg1.trim());

// let msg="Hi";
// let msg1="Macha 😎"
// // console.log(msg+" "+msg1);
// console.log(msg.concat(" ",msg1));

// let msg="Hello"
// console.log(msg.charAt(5));


// let a="4949"
// // console.log(a.padStart(4,"$"));
// console.log(a.padEnd(4,"X"));



// let username=" ramu "
// if(username.trim().length < 3){
//     console.log("Invali username"); 
// }
// else{
//     console.log("Valid user");
    
// }

let email="Palak@gmail.com"
if(email.includes("@")){
    console.log("valid email");
}
else{
    console.log("Invalid");
    
}