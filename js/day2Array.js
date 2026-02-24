//array methods
//let a = new array()

//index starts from 0
//length starts from 1

var arr = [10, 20,"steffi", true,[33,34,'dhanish',false]] //two dimension
console.log(arr)
console.log(arr[0])
console.log(arr[1])
console.log(arr[2])
console.log(arr[3])
console.log(arr[4])
console.log(arr[5])
console.log(arr.length)
console.log(arr.length-1)//property length: 5-1=4
console.log(arr[4][2])

//push-to add values to the end
var arr = [10,20,30]
arr.push(50,70,'steffi')
console.log(arr)

//pop-to remove values(default to remove the last element )
arr.pop()
console.log(arr)

//to string - to convert to string

var a = [10,'steffi',true]
var b = a.toString()
console.log(b)

//shift-to remove the first element
var arr = [10,20,30]
arr.shift()  
console.log(arr)

//unshift- to add values from the first
arr.unshift (20,33,44)
console.log(arr)

//concat- to add values
var arr1 = [1,2,3]
let arr2 = [4,5,6]
const arr3 = [7,8,9]
var store = arr1.concat(arr2, arr3)
console.log(store)

console.log(store.toString())
console.log(arr1+arr2+arr3)
console.log(arr1,arr2,arr3)

//splice -based on starrting index,deletcount,...values

var arr = [100,200,300,400,500,600]
//remove
arr.splice(1 , 2 )
console.log(arr)
//add
arr.splice(2,0,99,98)
console.log(arr)
//replace
arr.splice(1,3,101,202,303)
console.log(arr)

//map - transformator

var arr = [4 , 9,16,25,36,'steffi']

var art = arr.map (Math.sqrt)
console.log(art)

 var store = arr.map(function(v){return v + 2})
 console.log(store)

 //filter

var arr = [1,2,3,4,5,6,7,8,9]
var store = arr.filter(function (v){return v % 2 != 0})
console.log(store)

//reduce- previous value,current value 

var arr = [10,20,30,40,50,60]
var store = arr. reduce(function(num1, num2){return num1 + num2},0)
console.log(store)
//num1 0+ num2 10=10
//num2 10 + num3 20 = 30
//num3 30 + num4 30 =60
//num4 60 + num5 40 = 100 ...

//reverse
var arr = [101,'steffi',202]
arr.reverse()
console.log(arr)

//slice = based on starting index between ending index + 1
var arr = [100,200,300,400,500,600]
var store = arr.slice(2 , 5)
console.log(store)

//values

var arr = [10,20,30,40]
var store = arr. values()
for (const abc of store){
    console.log(abc)
}
 
//for each

var arr = [ 'java', 'script' , 'javascript', 'selenium']
arr.forEach (function(v){console.log(v)})

//join

var arr = [10,20,30,40]
console.log(arr.join('=')) 

//entries

var arr = [100,'playwright',true]
for (const [index,values] of arr.entries()){
    console.log([index,values])
    
}//console.log([index])
//console.log([values])


//sort
//asc
var arr = [11,2,34,56,78,99]
var store = arr.sort(function(a,b){
    return a-b
})
console.log (store)

//desc
var store = arr.sort((a,b) => {
    return b-a
})
console.log(store)

var str = ['chennai','Bangladesh','Arani','Cuddalore','Banglore','ariyalur']
console.log(str.sort())

console.log(str.sort().reverse())

