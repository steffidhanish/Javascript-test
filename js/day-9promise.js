//handling- promise is an object

//approach1
let prom1=new Promise((resolve,reject) =>{
    let paymentStatus=true

    if(paymentStatus){
        resolve()
    }
    else{
        reject()
    }
})

//console.log(prom1)

//hoisting

prom1.then(sucess).catch(failed)

function sucess(){
    console.log('happy to see you')
}

function failed(){
    console.log('sorry some emergency...')
    
}


//approach

let prom2=new Promise((resolve,reject)=>{
    let paymentStatus=false

    if(paymentStatus){
        resolve('i got a payment')
    }
    else{
        reject(new Error('i did not recieved'))
    }
})

//console.log(prom2)

prom2.then((a)=>console.log(a))
.catch((b)=>console.log(b))

//approach

Promise.all([
    Promise.resolve('good morning'),
    Promise.resolve('afternoon'),
    Promise.resolve('evening'),
]).then((res)=>console.log(res))

//promise race

Promise.race([
    new Promise(res=>setTimeout(res,3000,'start')),
    new Promise(res=>setTimeout(res,2000,'middle')),
    new Promise(res=>setTimeout(res,3000,'end'))
]).then((a)=>console.log(a))
  .catch(b=>console.log(b))


//promise settled

Promise.allSettled([
    Promise.resolve('sucess'),
    Promise.reject('failed')
]).then(results=>console.log(results))