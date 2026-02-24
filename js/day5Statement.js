//conditional statement
//if,else if,else,switch-break

var mark = 60
if(mark>=60){
    console.log('GRADE:A')
}
else if (mark>70){console.log('GRADE:B')}
else if (mark>80){console.log('GRADE:C')}
else if (mark>90){console.log('GRADE:D')}
else{console.log('GRADE:E')}


if(mark>=60){console.log('your pass with high value')
    if(mark)  //nested if
    {console.log(true)}
    if(mark){console.log(false)}
}

//switch case

var day = 3
switch (day){
    case 1:
        console.log('MONDAY')
    break
    case 2:
        console.log('TUESDAY')
    break
    case 3:
        console.log('WEDNESDAY')
    case 4:
        console.log('THURSDAY')
    case 5:
        console.log('FRIDAY')
    default :
        console.log('holiday')


}


// type of convertion

var a = 101
console.log(a)
console.log(typeof a)

var str = String(a)
console.log(str)
console.log(typeof str)

//number

var sss = '345'
console.log(sss)
console.log(typeof sss)

var num =Number(sss)
console.log(num)
console.log(typeof sss)

//boolean

var b = -234
console.log(b)

var boo = Boolean(b)
console.log(boo)
console.log(typeof boo)

//array

var ar = 102030
console.log(ar)

var arr = Array(ar)
console.log(arr)
console.log(typeof arr)

//object

var ob = 'steffi'
console.log(ob)

var obj = Object(ob)
console.log(obj)
console.log(typeof obj)

//error
//reference error
//type error
//syntax error
//aggregrate error
//media error