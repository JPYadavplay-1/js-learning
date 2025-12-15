let a = 10 , b= 20 
let res = a>b?"a is greater":"b is greater"
console.log(res);

let a1 = 20 , b1= 2
let res1 = a1>b1?"a is greater":"b is greater"
console.log(res1);


let a2 = 20 , b2= 2 , c2 = 45
let res2 = a2>b2?(a2 > c2?"a2 is greater":"c2 is greater")
                 :(b2>c2?"b2 is greater" : "c2 is greater")
console.log(res2);

let a3 = 20 , b3= 200 , c3 = 45
let res3 = a3>b3?(a3 > c3?"a2 is greater":"c2 is greater")
                 :(b3>c3?"b2 is greater" : "c2 is greater")
console.log(res3);


let x = 10, y = 20, z = 30, j = 40, k = 50, l = 60;

let result = 
    x > y
        ? (x > z
            ? (x > j
                ? (x > k
                    ? (x > l ? "x is greatest" : "l is greatest")
                    : (k > l ? "k is greatest" : "l is greatest")
                )
                : (j > k
                    ? (j > l ? "j is greatest" : "l is greatest")
                    : (k > l ? "k is greatest" : "l is greatest")
                )
            )
            : (z > j
                ? (z > k
                    ? (z > l ? "z is greatest" : "l is greatest")
                    : (k > l ? "k is greatest" : "l is greatest")
                )
                : (j > k
                    ? (j > l ? "j is greatest" : "l is greatest")
                    : (k > l ? "k is greatest" : "l is greatest")
                )
            )
        )
        : (y > z
            ? (y > j
                ? (y > k
                    ? (y > l ? "y is greatest" : "l is greatest")
                    : (k > l ? "k is greatest" : "l is greatest")
                )
                : (j > k
                    ? (j > l ? "j is greatest" : "l is greatest")
                    : (k > l ? "k is greatest" : "l is greatest")
                )
            )
            : (z > j
                ? (z > k
                    ? (z > l ? "z is greatest" : "l is greatest")
                    : (k > l ? "k is greatest" : "l is greatest")
                )
                : (j > k
                    ? (j > l ? "j is greatest" : "l is greatest")
                    : (k > l ? "k is greatest" : "l is greatest")
                )
            )
        );

console.log(result);

