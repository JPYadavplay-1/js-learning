// console.log(window)

var a = 10
console.log(a);

let b = 20
console.log(b);

const c = 30
console.log(c);

// var can be re-declared and updated
var a = 100
console.log(a);

// let can be updated but cannot be re-declared
// let b = 200 // Uncaught SyntaxError: Identifier 'b' has already been declared
b = 200
console.log(b);

// const cannot be updated or re-declared
// const c = 300 // Uncaught SyntaxError: Identifier 'c' has already been declared
// c = 300 // Uncaught TypeError: Assignment to constant variable.
console.log(c);

// var is function scoped
function varTest() {
    var x = 1;
    if (true) {
        var x = 2;  // same variable
        console.log(x);  // 2
    }
    console.log(x);  // 2
}
varTest();

// let is block scoped
function letTest() {
    let y = 1;
    if (true) {
        let y = 2;  // different variable
        console.log(y);  // 2
    }
    console.log(y);  // 1
}
letTest();   


// const is block scoped
function constTest() {
    const z = 1;
    if (true) {
        const z = 2;  // different variable
        console.log(z);  // 2
    }
    console.log(z);  // 1
}
constTest();    

// Hoisting with var
console.log(a2); // undefined

a2=10
console.log(a2); // 10

// Hoisting with var
//
console.log(m); // undefined
var m = 5;
console.log(m); // 5

// Hoisting with let
// console.log(n); // Uncaught ReferenceError: Cannot access 'n' before initialization
let n = 10;
console.log(n); // 10

// Hoisting with const
// console.log(o); // Uncaught ReferenceError: Cannot access 'o' before initialization
const o = 15;
console.log(o); // 15   

//let and const 

//declaration is not posisble 
//so initilization is also not possible 


// Global vs Local Scope
var globalVar = "I am global";

function checkScope() {
    var localVar = "I am local";
    console.log(globalVar); // Accessible
    console.log(localVar);  // Accessible
}

checkScope();
// console.log(localVar); // Uncaught ReferenceError: localVar is not defined
console.log(globalVar); // Accessible   

// Implicit Global Variable
function implicitGlobal() {
    implicitVar = "I am implicitly global";
}

implicitGlobal();
console.log(implicitVar); // Accessible due to implicit global declaration      


// Strict Mode
"use strict";           

function strictModeTest() {
    // implicitStrictVar = "This will cause an error in strict mode"; // Uncaught ReferenceError: implicitStrictVar is not defined
    var explicitVar = "This is fine";
    console.log(explicitVar);
}

strictModeTest();
 console.log(implicitStrictVar); // Uncaught ReferenceError: implicitStrictVar is not defined     


 // Summary
// 1. Use 'let' and 'const' for block-scoped variables.
// 2. Avoid using 'var' to prevent scope-related issues.
// 3. Always declare variables explicitly to avoid implicit globals.
// 4. Use strict mode to catch common coding mistakes.  
// 5. Understand hoisting behavior for better code management.
// 6. Be mindful of global vs local scope to prevent unintended variable access.
// 7. Prefer 'const' for variables that shouldn't change, enhancing code clarity and safety.

    