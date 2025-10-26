// For each of the 10 tasks below, write a console.log(...) statement that satisfies the
// requirement. Write your code to accomplish the programming task beneath each comment.

// 1. Write code to output the following string to the console:
// "Hello World!"

let greeting = "Hello World!"; 
console.log(greeting);

// 2. Write code to concatenate three strings and output the result to the console:
// "Hello", " ", "World!"
let str1 = "Hello";
let str2 = "";
let str3 = "World!";
console.log(str1 + str2 + str3);


// 3. Write code to output "Hello" on one line and "World!" on the next line to the console.
// *Note: You should only have one console.log() statement - how do you add a new line in
// a string?...

let greeting2 = "Hello\nWorld!";
console.log(greeting2);

// 4. Write code to output the result of the arithmetic expression to the console:
// 3 * 8 + 2;

let math = 3 * 8 + 2;
console.log(math);

//added more info to page

// 5. Write code to output the result of the comparison:
// 5 is less than 10.
console.log(Math.min(5, 10));


// 6. Write code to output the result of the comparison:
// 10 is greater than 5.
console.log (Math.max(5, 10));


// 7. Write code to output the result of the comparison:
// "Apples" is NOT equal to "Oranges"

let fruits = "Apples" !== "Oranges";
console.log(fruits);


// 8. Write code to output the result of the comparison:
// 10 * 10 is greater than 50 AND 5 * 5 is less than 50
let answer = (10 * 10 > 50) && (5 * 5 < 50);
console.log(answer);

// 9. Write code to output the result of the comparison:
// 1 + 2 is greater than 5 OR 1 * 10 is greater than 5
let OR = (1 + 2 > 5) || (1 * 10 > 5);
console.log(OR);

// 10. Write code that demonstrates an automatic type conversion as shown in Chapter 01.
console.log(8 * null);

console.log("5" - 1);

console.log("5" + 1);

console.log("five" * 2);

console.log(false == 0);
