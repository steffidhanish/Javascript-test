//object
//approach1

var obj1 = {
    name : 'steffi',
    company:'indigo',
    jobstatus: false,
    empId:345,
    height:5.2

}

console.log(obj1)

//dot notation

console.log(obj1.empId)


//brace notation

console.log(obj1['company'])

//add

obj1.weight = 60
console.log(obj1)

//update

obj1.name = 'steffidhanish'
console.log(obj1)

//delete

delete obj1.company
console.log(obj1)

//approach2

var obj2 = new Object

obj2.name = 'viyaan'
obj2.age =25
obj2.job = true
obj2.course = function(){
    console.log('hello world')
}

obj2.arr ={stdname :'shiya',stdid:890,stdcourse:'BA'
}

console.log(obj2)
console.log(obj2.course())

//add

obj2.empId = 678
console.log(obj2)

//update

obj2.name = 'emira'
console.log(obj2)

//delete

delete obj2.course
console.log(obj2)

//class - base,parent,super
//THIS is a keyword to access current class properties

class user1{
    constructor(){
        this .name = 'jungkook'
        this.course = 'javascript'
    }

    logIn(name){ //camelcase
        console.log('hi',name,'welcome!') //local
    }
    logOut(){
        console.log('hi',this.name,'thank you fot attending today session', this.course) //global

    }
    }


var person1 = new user1()

    person1.logIn('steffi')
    person1.logOut()



//CLASS - derived, child, sub
//STATIC is a keyword. we can access by using class name only without creating an object.
//static property(variables)aned static method(functions)

//inheritence - using extends words. use to acces parent class methods.
//super- is keyword. use to access parent class properties
//method chaining

class User2 {
    //static variable(property)
    static countfall = 0

    constructor(name,ai){
          //parent class properties access
        this.count =0
        User2.countOfMail++
    }

    fetchData(){
        console.log(`this is one mail multi user count:${ ++this.count}`)

    }

    static display(){  //static method
        console.log(`This is the unique mail count:${User2.CountOfMail}`)

    }
}

let p2 = new User2()

p2.fetchData()
p2.fetchData()


User2.display()
User2.display()





