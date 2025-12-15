let c = 20;
function test(){
    let c = 64
    //console.log("my inner function")
    console.log(`"my inner function:"${c}`)
    return c
}
console.log(test())
//console.log(c)

let x = 10

function test1(){
    let x = 44564
    console.log(`"my inner function:"${x}`)
    return x
}
console.log(test1())
console.log(x)