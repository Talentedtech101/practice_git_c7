// function fetchFromMTN() {
//     return 1;
// }

// function anAction() {

//     try {
//         const result = fetchFromMTN()
//         return result;
//     } catch(err) {
//         return err.message
//     }
// }

// console.log(anAction())

// const promise = new Promise((resolve, reject) => {
//     if (true) {
//         resolve("Success")
//     } else {
//         reject("Failed")
//     }
// }) 

// promise.then(result => {
//     console.log(result)
// }).catch(error => {
//     console.log(error)
// })

// const results = await Promise.all(
//     [
//         fetchFromMTN(),
//         anAction()
//     ]
// )

// const together = await [fetchFromMTN(), anAction()]

// console.log(together)

// setTimeout(() => {
//     console.log('Yipee michael has been released!!')
// }, 2000)


// setInterval(() => {
//     console.log('Yipee michael has been released!!')
// }, 2000)


//Exporting Files to another file 

//USING THE NAMED EXPORT
export function sum (a, b) {
    return a + b;
}

//USING DEFAULT EXPORT
export default class Tweet {
    constructor(title, year, verified) {
        this.title = title
        this.year = year
        this.verified = verified
    }   
}

const tweet1 = new Tweet("Elon billions", 2006, true);

console.log(tweet1)



