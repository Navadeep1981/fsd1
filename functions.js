// Addition function
function callAdd(x, y) {
    let z = x + y;
    return z;          // must return value
}
console.log("Add: " + callAdd(10, 5));


// Subtraction (Function Expression)
let s = function(x, y) {
    let z = x - y;
    return z;
};
console.log("Sub: " + s(10, 5));


// Multiplication (Function Expression)
let mul = function(x, y) {
    return x * y;
};
console.log("Mul: " + mul(10, 5));


// Division (Arrow Function)
let calDiv = (x, y) => {
    return x / y;   // use / not :
};
console.log("Div: " + calDiv(10, 5));