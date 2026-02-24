//loops

//for-initializattion,condition,increment/decrement

for(let i=1 ; i<=5 ; i++){
    //1<=5=1
    //2<=5=2
    //....
    //6<=5=stop
    console.log(i)
}

console.log('---while---')

//while
//initialization,condition,increment/decrement

let j=1

while(j<=5){
    console.log(j)
    j++
}
console.log('---do while---')

//do while
//initialization,increment/decrement,condition


let k = 1

do{
    console.log(k)
    k++
}
while(k<=5)

//for of

var rrr = ['steffi','dhanish','emira','viyaan','shiya','shaan']
for (const names of rrr){
    console.log(names)
} 
    

for(let n = 0 ; n <= rrr.length-1 ; n++){
    console.log(rrr[n],n)
}

//for each

rrr.forEach(function(n){
    console.log(n)
})

//for in
var obj = {
    company:'techM',
    job:true,
    empID:876,
    status:false
}

for (const key in obj){
    //console.log(key)
    //console.log(obj[key])
    console.log(key +":" + obj[key])
}

