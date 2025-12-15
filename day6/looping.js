//for loop

for( let i = 1 ; i<=5 ; i++){
    console.log('hi')
}

for(let j = 1 ; j<=5 ; j++ ){
    console.log(j)
}

for(let k = 1 ; k<=5 ; k++){
    console.log("hello");
    console.log("\n")
    
}
let l = "";

for (let i = 1; i <= 6; i++) {
    l += "jp";
    l += "\n";
}

console.log(l);

let str = ""

for ( let i = 1 ; i<=2 ; i++){
    for ( let j = 1 ; j<=5; j++){
        str += "for nested"
    }
}
console.log(str);

//while loop


let k = 1;
while(k<=5){
    console.log("while")
    k++
}

let a = 1
while(a<=5){
    console.log("dhile again")
    a++
}


// do while 

let b = 1
do{
    console.log("dowhile")
    b++
}
while(b<=5)


    let c = 1
    do{
        console.log("do while again");
        c++
        
    }
    while(c<=5)