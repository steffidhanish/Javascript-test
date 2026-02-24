//string methods

//slice-based on starting index between index+1

var str = 'javascript programmimg'
var store = str.slice(0,10)
console.log(store)
var store = str.slice(11,22)
console.log(store)
var store = str.slice(-22, -11)
console.log(store)

//sub string
var store = str.substring(0,10)
console.log(store)
var store = str.substring(-10,0)
console.log(store)

//replace

var str = 'javascript playwright ,java selenium'
var store = str.replace('java','type')
console.log(store)

//replaceall

console.log(str.replaceAll('java','type'))

//uppercase

var str = 'javascript playwright'
console.log(str.toUpperCase())

//lowercase
var str = 'JAVASCRIPT PLAYWRIGHT'
console.log(str.toLowerCase())
 //concat
 var str1 ='java'
 var str2 = 'script'
 var str3 ='programing'
 console.log(str1.concat(str2,str3))
 console.log(str1,str2,str3)
 console.log(str1+str2+str3)

 //trim

var str ='  java script  '
console.log(str.trim())
console.log(str.trimStart())
console.log(str.trimEnd())

//boolean return type methods
var boo = 'javascript with playwright'
//includes
console.log(boo.includes('javascript'))
//startswith
console.log(boo.startsWith('j'))
//endswith
console.log(boo.endsWith('t'))


//indexof
var str ='javascript with playwright'
console.log(str.indexOf('a'))

//last index of
console.log(str.lastIndexOf('a'))

//char at
console.log(str.charAt(7))

//split
var str = 'steffidhanish'
console.log(str.split('i'))

//repeat
var str ='javascript=>'
console.log(str.repeat(5))

//reverse

var name ='steffidhanish'
var rev =name.split('').reverse().join('')
console.log(rev)
