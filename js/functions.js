
function multiply(a, b) {
    return a * b;
}

let product = multiply(6, 7);
console.log(product);


function toCelsius(fahrenheit) {
    return (5 / 9) * (fahrenheit - 32);
}

let celsius = toCelsius(90);
console.log("90 degrees Fahrenheit is " + celsius + " degrees Celsius");
console.log("90 degrees Fahrenheit is " + toCelsius(90) + " degrees Celsius");



let users = [
    {
        user_id: 1,
        firstname: "David",
        lastname: "Obineme",
        occupation: "Student"
    },
    {
        user_id: 2,
        firstname: "John",
        lastname: "Smith",
        occupation: "Developer"
    },
    {
        user_id: 3,
        firstname: "Sarah",
        lastname: "Johnson",
        occupation: "Designer"
    }
];


function getUsers() {
    return users;
}

let userData = getUsers();
console.log(userData);


function addNumbers(a, b, displayResult) {
    let sum = a + b;
    displayResult(sum);
}

function displayResult(result) {
    console.log("The sum is " + result);
}

addNumbers(10, 20, displayResult);




function multiplyNumbers(a, b, displayResult2) {
    let product = a * b;
    displayResult2(product);
}

function displayResult2(result) {
    console.log("The product is " + result);
}

multiplyNumbers(5, 10, displayResult2);



function displayMessage() {
    console.log("This message appeared after 3 seconds");
}

setTimeout(displayMessage, 3000);


function setTimeout2(displayMessage, delay) {
    setTimeout(displayMessage, delay);
}

setTimeout2(displayMessage, 5000);