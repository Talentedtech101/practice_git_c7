//NAMED IMPORT 
import Tweet, { sum } from './esm_m.js';

//DEFAULT IMPORT
import myDefault from './esm_m.js'

//IMPORT WHOLE EXPORTS IN file full_file BECAUSE IT HAS MULTIPLE EXPORTS
import * as all_exports from './full_file.js'
import { taxCalculator } from './heavyCalculation.js';

//FOR THE RE-EXPORT
import { login, logout} from './my_files/file2.js'




//NAMED
console.log(sum(50, 70))


//DEFUALT
const tweet2 = new Tweet("Bill gates thrillions", 2004, false)
console.log(tweet2)


//MULTIPLE IMPORT REMEMBER ADD THE NEW NAME FROM IMPORTING 
console.log(all_exports.add(20, 10))
console.log(all_exports.subtract(20, 10))
console.log(all_exports.multiply(20, 10))
console.log(all_exports.division(20, 10))


//FOR THE RE-EXPORT
console.log(login())
console.log(logout())


//DYNAMIC IMPORT 

async function calculateTaxButton() {
    const module = await import ('./heavyCalculation.js')
    console.log(module.taxCalculator());
}

calculateTaxButton()
console.log("This will run before the tax calculation is done")

