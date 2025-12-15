// Function a
let a = function(){
    console.log("a");
};

a();                 // prints "a"
console.log(a());   // prints "a" then undefined



// Function b1 - does not overwrite parameters
let b1 = function(a, b) {   
    return a + b;
};

console.log(b1(20, 30));  // 50



// Function b2 - overwrites parameters
let b2 = function(a, b) {
    a = 10;
    b = 30;
    return a + b;
};

console.log(b2(20, 30)); // 40



// Inner variable shadows outer variable
let a1 = 20;

function test1() {
    let a = 10;
    console.log(a); // 10
}

test1();
console.log(a1); // 20



// Parameter shadows outer variable
let a2 = 20;

function test2(a) {  
    a = 10;
    console.log(a); // 10
}

test2(30);
console.log(a2); // 20



// Shadowing with x
let x = 5;

function fun() {
    let x = 50;
    console.log(x); // 50
}

fun();
console.log(x); // 5



// Another b function
let b3 = function(a, b) {
    a = 10;  
    b = 30;  
    return a + b;
};

console.log(b3(20, 30)); // 40


function outer() {
    let outerVar = "I'm outside!";

    function inner() {
        console.log(outerVar); // Accessing outer variable
    }

    inner();
}

outer(); // prints "I'm outside!"   

