let a = 10 , b =5 // when a declare the variable in one line then for other variable  like b we need to put comma(,) after first variable it will be default let only
// Arithmetic Operators
    console.log(a+b); //15
    console.log(a-b);//5
    console.log(a*b);//50
    console.log(a/b);//2
    console.log(a%b);//0
    console.log(a**b);//100000

// Increment and Decrement
a++;console.log(a)//
console.log(a);//11
b--;
console.log(b);//5console.log(b);//4
console.log(b);//4  
++a;
console.log(a);//12
--b;
console.log(b);//3  

// increments

h = 2;
h++ + ++h + --h + h--
// Correct breakdown: 2 + 4 + 3 + 3 = 12
console.log("h value after increment and decrement", h);
// Final h = 2


let k = 10;
let r = k-- + --k + k++ + k;
// Correct breakdown: 10 + 8 + 8 + 9 = 35
console.log("k value after increment and decrement", k);
// Final k = 9


let p = 5;
let q = --p - p-- + p + ++p;
// Correct breakdown: 4 - 4 + 3 + 4 = 7
console.log("p value after decrement and increment", p);
// Final p = 4
  


// Assignment Operators
let c= 20;
c += a; // c = c + a
console.log(c);
c -= b; // c = c - b
console.log(c);
c *= 2; // c = c * 2
console.log(c);
c /= 4; // c = c / 4        
console.log(c);
//relational operators
let x = 10;
let y = '10';

console.log(x == y);  // true (loose equality)
console.log(x === y); // false (strict equality)
console.log(x != y);  // false (loose inequality)
console.log(x !== y); // true (strict inequality)

let m = 15, n = 20;
console.log(m > n);  // false
console.log(m < n);  // true
console.log(m >= 15); // true
console.log(n <= 20); // true   
console.log(m > 10 && n < 25); // true (logical AND)
console.log(m < 10 || n > 15); // true (logical OR)
console.log(!(m > n)); // true (logical NOT)    


// Additional Operators Examples        
// Comparison Operators
console.log(a == b); // Equal to
console.log(a != b); // Not equal to
console.log(a > b);  // Greater than
console.log(a < b);  // Less than
console.log(a >= b); // Greater than or equal to
console.log(a <= b); // Less than or equal to

// Logical Operators
console.log((a > 5) && (b < 10)); // Logical AND
console.log((a > 15) || (b < 10)); // Logical OR
console.log(!(a > b)); // Logical NOT

// Bitwise Operators
console.log(a & b); // Bitwise AND
console.log(a | b); // Bitwise OR
console.log(a ^ b); // Bitwise XOR
console.log(~a);    // Bitwise NOT
console.log(a << 1); // Left shift
console.log(a >> 1); // Right shift

// Type Operators
console.log(typeof a); // Type of a
console.log(typeof b); // Type of b

// String Operators
let str1 = "Hello, ";
let str2 = "World!";
console.log(str1 + str2); // String concatenation

// More Arithmetic Operators        
    

console.log("a + b =", a + b); // Addition
console.log("a - b =", a - b); // Subtraction
console.log("a * b =", a * b); // Multiplication
console.log("a / b =", a / b); // Division
console.log("a % b =", a % b); // Modulus
console.log("a ** b =", a ** b); // Exponentiation

// Increment and Decrement
a++;
console.log("After increment, a =", a);
b--;
console.log("After decrement, b =", b);

// Assignment Operators
c = 20;
c += a; // c = c + a
console.log("After c += a, c =", c);
c -= b; // c = c - b
console.log("After c -= b, c =", c);
c *= 2; // c = c * 2
console.log("After c *= 2, c =", c);
c /= 4; // c = c / 4        