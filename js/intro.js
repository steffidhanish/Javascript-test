//single line comment
/**
 * multiple
 * line
 * comments
 */
//1 fixed values
console.log("steffi 1234")
console.log (2345)
console.log(true)
console.log(['dhanish', 234 , false])
console.log({name:"steffi" , day : 1 , course : true})
//2 variables

//variable keywords-var,let,const

//var-function scope


var a =10
console.log(a)
var a = 20 //redeclaration is allowed
a = 30 //reassign is allowed



//let - block scope
let b = 100 //re assign is allowed
console.log(b)
b = 300


//const - block and immutable scope
const c = 1000  // re declaration and re assign are not allowed
console.log(c)


//Global
var abc = 100
console.log (abc)
{ //local
    var abc = 200
console.log(abc)}

//global
let rty = 300
console.log(rty)
{//local
    let rty = 500
    console.log(rty)}

//global
const yui = 900
console.log(yui)
{//local 
    const uio = 700
console.log(uio)}


//data types
//primitive - immutable (cannot change )-stack memory

//number
var n = 3
console.log(typeof n)

//string
var s = "steffi"
console.log (typeof s)

//boolean
var o = true
console.log(typeof o)

//null
let m = null
console.log(m)



//undefined
 let u
 console.log( typeof u)


 //nan - not a number
 let r = 'hello' * 5
 console.log( typeof r)


 //non- primitive -mutable (can change) - heap memory

 //array
 const arr = [10,"steffi", true]
 console.log(typeof arr)

 //object
 const obj = {name :'dhanish' , age : 28 , company : 'barclays'}
 console.log( typeof obj)

 //function
 function sis() {
    console.log('santhiya')
       
 }

 sis() 
    console.log(typeof sis)
    var mm=[10,20,30]
    console.log(
    )

function addtwonumbers(a,b){
    return a+b
} 

console.log(addtwonumbers(1,2))

var cdd = addtwonumbers(3,5)
console.log(cdd)