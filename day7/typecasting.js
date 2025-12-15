//implicit typecasting


let a = 10 , b= "20"
console.log(a+b);//1020
console.log(b-a);//10
console.log(b/a);//2
console.log(b%a);//0
console.log(b*2);//40
console.log(b++);//20
console.log(b);//21
console.log(a+b);
console.log(a*true);//10*1--> 10

console.log(20*true+false*"5"-"8");//12
console.log(15*false+true-"true"+"20a");//NaN20a
//15*0+1-"true"+"20a"
//0+1-"true"+"20a"
//nan+"20a"
//nan20a

console.log(1-"true");//nan
console.log("20a"*5);//NaN

//explicit typecasting

let c= 10 , d = "20"

console.log(c+ Number(d));//30
console.log(Boolean(c)+Number(d));//21
console.log(String(c));
console.log(String(c)+Number(d));
console.log(String(c)-Number(d));
//"10"-20
//10-20//-10
console.log(c*Boolean(d));
console.log(c*Number(2n));
console.log(BigInt(c));





















