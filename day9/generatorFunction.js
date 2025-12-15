// Generator 1 (no yield)
function* demo() {
    console.log("hi");
}

let a = demo();
console.log(a);
console.log(a.next().value);
console.log(a);


// Generator 2 (multiple yields)
function* demo1() {
    yield "hi";
    yield "hello";
    yield "bye";
}

let c = demo1();
console.log(c);
console.log(c.next().value);
console.log(c.next().value);
console.log(c.next().value);
console.log(c.next().done);


// Generator 3 (console + yield)
function* demo2() {
    console.log("hi js");

    yield "hi";
    yield "hello";
    yield "bye";
}

let d = demo2();
console.log(d.next().value);
console.log(d.next().value);



let x = function *(){
    yield "hello"
}
let r=x()
console.log(r.next().value);
