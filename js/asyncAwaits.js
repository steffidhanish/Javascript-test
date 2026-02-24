//async&await

//sync
console.log('start')
console.log('middle')
console.log('end')

//a sync
console.log('morning')
setTimeout(()=>console.log('afternoon'),2000)
console.log('evening')


//error handling

try{
    let input = '23'

    if(isNaN(input)){
        throw'invalid detail'
    }
    else if(input==''){
        throw'mandtodary field'
    }else{
        console.log('thank you for the submit')
    }

}catch(er){
    console.log(new Error(er))
}

//async

function greet(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            //resolve('thank you for attend async session')
            reject('today is the end of js')
        })
    })
}

//console.log(greet())


async function display(){
    console.log('hi, this is async')
    try{
        let prom= await greet()
        console.log(prom)
    }catch(err){
        console.log(err)

    }
    console.log('thats all about')
}

display()