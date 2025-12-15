//number

let a = 10;
// console.log(a);
// console.log(typeof a);

let a1 = -20.5
// console.log(a1);
// console.log(typeof(a1));

let a2 = ""
// console.log(a2);
// console.log(typeof a2);


let a3 = "jp"
// console.log(a3);
// console.log(typeof a3);

//bigint

let b = 10n
// console.log(b)
// console.log(typeof b);

// let b1 = -10.2n
// console.log(b1);
// console.log(typeof b1);

// let b2 = -5645n
// console.log(b2);
// console.log(typeof b2);


// for big int we should use only number 

//string

// three ways we can declare with string "" double quotes , '' single quotes , `` backtics

let x ="jp"
// console.log(x);
// console.log(typeof x);

let y = "435"
// console.log(y);
// console.log(typeof y);

let z = "30df"

// console.log(z);

// console.log(typeof z);


//adding string 

//let str = 'im'a QE ' // syntex error because single quote is not acceted multiple times to over come this we use double quotes


let str = "i'am a QE "
// console.log( str)
// console.log(typeof str)

let str1 = 10 ;

let str2 = str + str1 //i'am a QE 10
// console.log(str2)//i'am a QE 10


let str3 = "hi jp " + str + str1 + " years of experience"
// console.log(str3)//hi jp i'am a QE 10 years

 //using string interpolation  ${}


 let j = 10

 let k = 6

 let j1 = `i'm a  QE engineer with ${j} years of experience , and im working on project since ${k} years`
//  console.log(j1)


 //boolean
 let c = true
//  console.log(c);
//  console.log(typeof c);
 
 let c1 = false 
//  console.log(c1);
//  console.log(typeof c1);

 //NaN

 let b2 = NaN
//  console.log(b2);//NaN
//  console.log(typeof b2); //number

 let s = "20d"
//  console.log(s);
//  console.log(isNaN(s));//true
//  console.log(typeof s);//string
//  console.log(typeof isNaN(s));//boolean

 //Null type of null is object

 let c3 = 10 
//  console.log(c3);
//  console.log(typeof c3);// num

 let c4 = null;
//  console.log(c4);
//  console.log(typeof c4);//object
 
 
 
 

 //undefined

 let c7
 console.log(typeof c7);//undefined
 
//  console.log(c7);//undefined

 let c8 = undefined
//  console.log(c8); // undefined
//  console.log(typeof c8);//undefined
 
 
 

 //Symbol

 let c9 = Symbol("jp")
//  console.log(c9);
//  console.log(typeof c9);
//  console.log(c9.description);


 //Objects

 let dolaDetails = {
    name : "dola",
    age:      26,
    isMarried : false
 }
// adding details and updating it 
 dolaDetails.city = "sec"
 dolaDetails.age = 25

 delete dolaDetails.age
 dolaDetails.age=24

 console.log(dolaDetails)
//  console.log(dolaDetails.name)
//  console.log(dolaDetails.age)
//  console.log(dolaDetails["age"])
 

// adding details without . 

dolaDetails["state"] = "Telangana"


let toyDetails = {
    "name": "duli",
    "material": "wood",
    batteryType:{
        "lethion":"3ams",
        "chargable":"yes",
        "size": 3

    },
    "remote": "yes"


}
console.log(toyDetails.name, toyDetails.batteryType.size)   
 
 





