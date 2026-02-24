//function type

//basic parameter

//without parameter

function greet(){
    console.log('hello world')
}
greet()

//with parameter

function generate(n){
    console.log('hi',n)
}
generate('vikram')
generate('dhanish')

//multi parameter

function isEven(num1,num2){
    return num1==num2
}
console.log(isEven(10,11))
console.log(isEven(5,5))

//default parameter

function dflt(name = 'Ai'){
   console.log('hi'+ name)
}
   dflt('feroz')
   dflt()

//function expression

//without parameter

   let a= function(){
    console.log('hi welcome')
   }
   a()

   
//with parameter

let b = function(n){
    return n*2
}
console.log(b(10))

//multi poarameter

let c = function(num1,num2,num3){
     return num1+num2-num3
}   
console.log(c(10,20,5))

//default parameter

let d = function(name = 'user'){
   console.log('hi',name,'how are you!')
}

d()
d('dhanish')

//arrow function
//without parammeter
let a1= ()=>{
    console.log('welcome to the tech world')
}
a1()

//with parameter

let b1 = (v)=>
    console.log(v+20)
b1(5)

//multi parameter

let c1 = (l,b,h)=>{
    return l*b*h
}
console.log(c1(2,4,6))

//default parameter

let d1 = (name = 'ai customer')=>{
    console.log('hi',name,'i got you')
}
d1()
d1('dhanish')

//hoisting

function robot(){
    console.log('hi this is robot')
}
robot(18)

function robot(age=23){
    console.log('hi this is steffi')
}

//hoisting is not possible for other function types
let r = function(){
    console.log('abc')

}
r()
r=-function(){
    console.log(123)
}

//anynomous function

console.log('start')
setTimeout(()=>console.log('middle'),3000)
console.log('end')

//IIFE- immeddiate invoked function expression

//(function){
//let secretkey = 'Test@1123'
//console.log('secret key is hidden...')
//})()

//call back function

function tcs(){
    console.log('employee list')
}

function capGemini(call){
    console.log('this is service based')
}
capGemini((tcs))

//======

function greet(name,callback){
    console.log('hello'+name);
    callback();
}
function sayBye(){
    console.log('goodBye');
}
greet('ravi',sayBye);

iphone(redmi())