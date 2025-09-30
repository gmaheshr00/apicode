
/*const Register =()=>{
    return new Promise((resolve,reject)=>{
      setTimeout(()=>{
        console.log("Registering user...");
        resolve();
      },3000)
    })
}
const Login =()=>{
    return new Promise((resolve,reject)=>{
      setTimeout(()=>{
        console.log("Logging in user...");
        resolve()
      },1000)
    })
}
const LoginOk=()=>{
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
          console.log("User is now logged in.");
          resolve("User logged in successfully");
        },1000)
    })
}

Register().then(Login).then(LoginOk).catch((error)=>console.log("Error:", error) );


let  a="the code is from let scope";
var  b="the code is from var scope";
const c="the code is from const scope";
function Scope(){
    document.write(a+"<br>");
    document.write(b+"<br>");
    document.write(c+"<br>");
}
Scope();

let a="the code is from let scope";
var b="the code is from var scope";
const c="the code is from const scope";
function Scope(){
    if(10>5){
       document.write(a+"<br>");
       document.write(b+"<br>");
       document.write(c+"<br>");
}
}
Scope();
function Rest(a,b,...c){
    console.log(a+b,c);
}
Rest(10,20,30,40,50,60);

let a =[1,2,3,4,5,6];
let b = [...a, 7, 8, 9];
console.log(b);
let a = [{name: "John", age: 30}, {name: "Jane", age: 25}];
let b = a.map((item)=>{
    console.log(`Name: ${item.name}, Age: ${item.age}`);
})
function add(a, b) {
    return `the sum of ${a} and ${b} is ${a + b}`;
}
console.log(add(10, 20));
let a=10
let result = a>5 ? "print a is greater than 5" : "print a is less than 5";
document.write(result);

let a=10;
if(a>5){
    document.write("a is positive");
}
else if(a<5){
    document.write("a is negative");
}
else{
    document.write("a is zero");
}
for(let i=0;i<10;i++){
    if(i%2===0){
        document.write(i + " is even<br>");
    }
    else{
        document.write(i + " is odd<br>");
    }
}*/

async function FetchData(){
    try{
     const response = await fetch('https://jsonplaceholder.typicode.com/posts');    
        let data = await response.json();
     document.write(JSON.stringify(data));
   } catch (error) {
        console.log("Error:", error.message);
    }
}
FetchData();