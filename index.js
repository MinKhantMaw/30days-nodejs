// const { generateRandomNumber, celciusToFaharenheit } = require("./utils");
// console.log(`Random Number: ${generateRandomNumber()}`);
// console.log(`Fahrenheit: ${celciusToFaharenheit(0)}`);

import { getPosts } from "./postController.js";

console.log(getPosts().length); // Output: 3
