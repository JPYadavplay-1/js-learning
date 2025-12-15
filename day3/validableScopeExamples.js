let a = 10
let b = 20

console.log(a)
console.log(b);

function test(){
    let a1 = 1000
console.log(a1);//inside

}
test() // console.log(test())
//outside console.log(a1) //ReferenceError: a1 is not defined becasue all is block scope that whu im ggetting this error to over come we can 
//write console.log in side the {} and point the method name test()




//DECLARE VARIBALE OUT SIDE FUNCTION

let b1; //declarition is done but not initilize
function test1(){
    b1 = 300
   // let b1 = 2000;// im initialization but we should not write let again , we already did it ,
   //if you do so then there will be new local variable created inside the function scope
    /*
    Inside the function, you wrote:

let b1 = 2000;


This creates a new local variable named b1 inside the function.
It does not modify the outer b1.

This is called shadowing: the inner b1 hides the outer one.
It is allowed in JavaScript, but can be confusing if you didn't intend it.


    */
return b1
}

console.log(b1); //undefined because we have not called the function yet to initilize the value
console.log(test1()); //300 because we have called the function and it will return the value of b1
console.log(b1); //300 because after calling the function the value of b1 is initilized to 300

//console.log(test1()) //300
//console.log(b1) //300 because after calling the function the value of b1 is initilized to 300


// example of shadowing 

let y = 10;  // outer variable

function test() {
    let y = 20;  // inner variable with same name
    console.log(y); // → 20
}

test();
console.log(y); // → 10
/*
Why this happens:

The x inside the function belongs only to the function (local scope).

The outer x is not changed.

The inner x shadows the outer one, meaning:

Inside the function → JavaScript uses the inner x

Outside the function → JavaScript uses the outer x
*/
