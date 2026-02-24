//operators

// 1 Arithmetic

var a = 10
var b = 20
var c = a+b
console.log(c)  //10+20

var c = a-b
console.log(c)  //+10-20

var c = a*b     //10*20
console.log(c)

var c = a/b  //quotient
console.log(c)

var c = a%b  //reminder
console.log(c)

var c = a**b  //power root 10*10*10 upto 20 times
console.log(c)

//2 assignment (=)

var a = 20
var b = 10
var a = a+b //a =20+10
console.log(a)

a = a-b //a = 30-10
console.log(a)

a*=b //a=20*10
console.log(a)

a/=b //a=200/10
console.log(a)

a%=b //a=20%10
console.log(a)

a**=b //a=0**10
console.log(a)

//3 comparison

var a = 100
var b = 200

console.log(a==b) //it will check loosly the content value
console.log(a===b)//it will check the type of the value


var a = 100
var b = '100'

console.log(a==b) 
console.log(a===b)
console.log(a<b)
console.log(a<=b)
console.log(a>b)
console.log(a>=b)
console.log(a!=b) //this is the statement we give so it says( true or false)
console.log(a!==b)

//logical
//&& AND ||OR ! NOT

var age = 18
if(age<56 & age>18){
    console.log('eligible')
}
else{ console.log('not eligible')}



if(age<56 & age>=18){
    console.log('eligible')
}
else{ console.log('not eligible')}


if(age<56 || age>18){
    console.log('eligible')
}
else{ console.log('not eligible')}

var abc
if(abc)
{console.log('eligible')}
else{console.log('not eligbile')}

var abc = 1
if(abc)
{console.log('this is value')}
else{console.log('this is not a value')}

var abc = 1
if(!abc)
{console.log('this is value')}
else{console.log('this is not a value')}

var abc = null
if(abc)
{console.log('this is value')}
else{console.log('this is not a value')}

var abc = 1
if(abc)
{console.log('true')}
else{console.log('false')}


var abc = 1
if(!abc)
{console.log('true')}
else{console.log('false')}


//ternary?

var mnc = 18
var ban = (mnc>18 & mnc=='18')? true:false
console.log(ban)

var ban = (mnc>=18 || mnc=='18')? true:false
console.log(ban)


var ban = (mnc>=18 || mnc=='18')? 'success': 'fail'
console.log(ban)

//unary
//pre & post increment

var a = 100
console.log(a++)
console.log(a)
console.log(a)


//pre & post decrement


var b =200
console.log(--b)
console.log(b)
console.log(b)

