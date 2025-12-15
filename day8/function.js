function demo(){
    console.log("hi")
}
//demo()

console.log(demo()); // hi undefined 
//undefined because there is no return stattement 

//with par and arguments

function demo1(a,b){
    console.log(a,b)
        console.log(a+b)



}

demo1()
console.log(demo1());

demo1(10,20)

//with more no.of param less arguments

function demo2(a,b,d){
    console.log(a,b);
    console.log(a+b);
}

demo2(10)
demo2(undefined)
demo2(null)

//with less no.of paramater more number of arguments

function demo3(a,b){
console.log(a,b);
console.log(a+b);

}
demo2(10,20,30)

//with less no.of param more arguments
//and accept all the argumnets

function demo4(a,b){
    console.log(a,b);
    console.log(a+b);
    console.log(arguments);//this s used to access all the argumnets
    console.log(arguments[0],arguments[1]);
    console.log(arguments[2]+arguments[3]);
    
    

}

demo4(10,20,30,40,50)


//function hoisting

demo5(20,40)

function demo5(a,b){
    console.log(a+b)
}

//return the value function


function demo6(){
    console.log("hello");
    return "tata bye bye"
    
}

demo6()
console.log(demo6())
console.log(demo6);


// no argumnet but with param
function demo7(a,b){
    console.log(a,b);
    console.log(a+b);
    


    function checkPrototype(proto, obj) {
    return proto.isPrototypeOf(obj);
}

// Example:
let animal = {};
let dog = Object.create(animal);

console.log(checkPrototype(animal, dog)); // true
console.log(checkPrototype(dog, animal)); // false

    

}
demo7()


//without para but arg

function demo8(){
    console.log(arguments);
    
}
demo8(10,20,30,40,50,60)
console.log(demo8);

//this keyword

var q = 10
function demo9(){
    var q = 20
    console.log(q);
    console.log(this.q);
    //console.log(window.q)
    
    
}
demo9()


class Car {
  constructor() {
    this.brand = "BMW";
  }
  show() {
    console.log(this.brand);
  }
}

const c = new Car();
c.show(); // BMW



function hasPrototype(proto, obj) {
    return Object.getPrototypeOf(obj) === proto;
}

// Example:
let vehicle = {};
let car = Object.create(vehicle);

console.log(hasPrototype(vehicle, car)); // true


function isInstance(obj, constructorFn) {
    return obj instanceof constructorFn;
}

// Example:
function Person() {}
let p = new Person();

console.log(isInstance(p, Person)); // true




