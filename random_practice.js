// let car = {
//     name: "corolla",
//     color: "red",
//     plateNumber: 29090
// }

// console.log(car.color)


// function operate(a, b, operation) {
//     if (operation == "add"){
//         return a + b
//     }else if (operation == "multiply"){
//         return a * b
//     }else{
//         return "Error";
//     }
// }

// console.log(operate(5, 3, "add"))
// console.log(operate(5, 3, "multiply"))

// function createName(name) {
//     return function(greet){
//         return `${greet} ${name}`
//     }
// }

// const sayHello = createName('Sam')

// console.log(sayHello('Good morning,'))

// function createCounter(start) {
//     return function () {
//         start++;
//         return start;
//     };
// }

// const count = createCounter(5);

// console.log(count());
// console.log(count());
// console.log(count());



// function createGreeting(name) {
//     return function(greet) {
//         return `${greet} ${name}`;
//     };
// }

// const greetJames = createGreeting("James");
// const greetSarah = createGreeting("Sarah");


// console.log(greetJames("Good morning"));
// console.log(greetSarah("Good evening"));
// console.log(greetSarah("Hello"));
// console.log(greetSarah("Welcome"));



// function createMessage(message) {
//     return function(name) {
//         return function (age){
//             return `${message} ${name} you are now ${age} years old!`
//     }
//         }    
// }



// console.log(createMessage("Hello")("James")("30"));



// function createPhone(name) {
//     return function(model) {
//         return function(color) {
//             return `The phone is a ${color} ${name} ${model}`;
//         }
//     } 
// }

// const phone = createPhone("iphone");

// console.log(phone("12")("red"));
// console.log(phone("13") ("green"))

// function createMultiplier(multiplier) {
//     return function(number){
//         return number * multiplier;
//     }
// }
// const double = createMultiplier(2)
// console.log(double(5))


//TAX CALCULATOR

// function createCalculator(taxRate) {
//     return function(price){
//         return price - (price * taxRate)
//     }
// }

// const vat = createCalculator(0.1)
// console.log(vat(100))



// function createMessenger(username) {
//     return function (message){
//         return `${message} ${username} `
//     }
// }

// const jamesChat = createMessenger("James")

// console.log(jamesChat("Hello"))

// function pointAwarder(score) {
//     return function(){
//         const points = 5;
//         return points * score;
//     }
// }

// const awardPoints = pointAwarder(6)

// console.log(awardPoints())



// const user = {
//     name: "Sam"
// }

// user.name = "James"

// console.log(user.name)





//THIS SHOWS CALLING A FUNCTION INSIDE A FUNCTION 
// class User {
//     set name (value){
//         this.name = value;
//     }
// }

// const user = new User()
// user.name = "James"


// function greet(){
//     greet()
// }

// greet()




// class User {
//     constructor(name) {
//         this._name = name
//     }

//     set name(value) {
//         if(value.length < 3){
//             throw new Error("Too short")    
//         }

//         this._name = value
//     }

//     get name() {
//         return this._name
//     }
// }


// const user = new User('G')

// console.log(user.name)


console.log(import.meta.url)



