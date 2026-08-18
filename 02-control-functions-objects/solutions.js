// Control Structures : 20 Challenges

// A1–A8: if / else / else if

// 1
let age = 15;
let status;
if (age < 13) {
  status = "child";
} else if (age < 18) {
  status = "teen";
} else {
  status = "adult";
}
console.log(status); // "teen"

// 2
let x = 0;
if (x) { console.log("truthy"); } else { console.log("falsy"); }

// 3
let num = -5;
if (num > 0) {
  console.log("positive");
} else if (num < 0) {
  console.log("negative");
} else {
  console.log("zero");
}

// 4
let a = "10";
let b = 10;
console.log(a == b ? "a == b is true" : "a == b is false");
console.log(a === b ? "a === b is true" : "a === b is false");

// 5
let score = 85;
if (score >= 90) console.log("A");
else if (score >= 80) console.log("B");
else if (score >= 70) console.log("C");
else if (score >= 60) console.log("D");
else console.log("F");

// 6 - fixed so "warm" prints at temp = 30
let temp = 30;
if (temp > 30) console.log("hot");
else if (temp >= 20) console.log("warm");
else console.log("cold");

// 7
let n = 9;
console.log(n % 2 === 0 ? "even" : "odd");

// 8
const user = { role: "editor", active: true };
if ((user.role === "admin" || user.role === "editor") && user.active === true) {
  console.log("can-edit");
}

// A9 - A16: Loops

// 9
let sum = 0;
for (let i = 1; i <= 100; i++) sum += i;
console.log(sum); // 5050

// 10
let i10 = 5;
while (i10 >= 1) {
  console.log(i10);
  i10--;
}

// 11
let count11 = 0;
do {
  console.log("count is:", count11);
  count11++;
} while (count11 < 3);

// 12
for (let i = 1; i <= 10; i++) console.log(3 * i);

// 13 - fixed
let i13 = 0;
while (i13 < 3) {
  console.log(i13);
  i13++;
}

// 14
function factorial(n) {
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}
console.log(factorial(5)); // 120

// 15
let hashes = "";
for (let i = 0; i < 5; i++) hashes += "#";
console.log(hashes);

// 16
let count16 = 0;
for (let i = 1; i <= 50; i++) {
  if (i % 2 === 0 && i % 5 === 0) count16++;
}
console.log(count16); // 5

// A17 - A20: switch

// 17
let day = "Sat";
switch (day) {
  case "Mon": case "Tue": case "Wed": case "Thu": case "Fri":
    console.log("weekday"); break;
  case "Sat": case "Sun":
    console.log("weekend"); break;
}

// 18
let month = 7;
let season;
switch (month) {
  case 12: case 1: case 2: season = "Winter"; break;
  case 3: case 4: case 5: season = "Spring"; break;
  case 6: case 7: case 8: season = "Summer"; break;
  case 9: case 10: case 11: season = "Autumn"; break;
}
console.log(season);

// 19
const color = "green";
switch (color) {
  case "red": console.log("stop"); break;
  case "yellow": console.log("slow"); break;
  default: console.log("go");
}

// 20
function start() { console.log("Starting..."); }
function stop() { console.log("Stopping..."); }
function pause() { console.log("Pausing..."); }
let command = "start";
switch (command) {
  case "start": start(); break;
  case "stop": stop(); break;
  case "pause": pause(); break;
  default: console.log("unknown");
}

// B) Functions: 10 Challenges

// 21
function add(a, b) { return a + b; }
console.log(add(3, 4)); // 7

// 22
const greet = function(name) { return "Hello, " + name; };
console.log(greet("Sara"));

// 23
setTimeout(function() { console.log("done"); }, 500);

// 24
console.log(declared());
function declared(){ return "A"; }
const expressed = function(){ return "B"; };
console.log(expressed());

// 25
function isEven(n) { return n % 2 === 0; }
console.log(isEven(8) ? "even" : "odd");

// B6 - B10: Default Parameters & More

// 26
function pow(base, exp = 2) { return base ** exp; }
console.log(pow(5));    // 25
console.log(pow(2, 3)); // 8

// 27
function formatName(first, last = "") { return (first + " " + last).trim(); }
console.log(formatName("Ali"));
console.log(formatName("Ali", "Hasan"));

// 28
function safeDivide(a, b = 1) { return b === 0 ? "∞" : a / b; }
console.log(safeDivide(10));
console.log(safeDivide(10, 0));

// 29
function applyDiscount(price, percent = 10) { return price - (price * percent / 100); }
console.log(applyDiscount(100));
console.log(applyDiscount(100, 25));

// 30
function repeatText(text, times = 1) {
  let result = "";
  for (let i = 0; i < times; i++) result += text;
  return result;
}
console.log(repeatText("Hi", 3));

// C) Objects & Arrays: 10 Challenges

// 31
const book = { title: "1984", author: "George Orwell", year: 1949 };
console.log(book.title);

// 32
book.pages = 328;
console.log(book);
delete book.year;
console.log(book);

// 33
const userObj = { first: "ayat", last: "Hassona" };
function fullName(u) { return u.first + " " + u.last; }
console.log(fullName(userObj));

// 34
const person = { name: "Lina", age: 25 };
console.log("Before:", person.age);
person.age = 26;
console.log("After:", person.age);

// 35
let settings = { theme: "light", lang: "en" };
settings.theme = settings.theme === "light" ? "dark" : "light";
console.log(settings.theme);

// C6 - C10: Arrays

// 36
let nums = [5, 2, 9, 1];
nums.push(10);
nums.shift();
console.log(nums, nums.length);

// 37
let letters = ["b", "a", "c"];
letters.sort();
console.log(letters);

// 38
let scores = [40, 100, 1, 5, 25, 10];
scores.sort((a, b) => a - b);
console.log(scores);

// 39
let colors = ["red", "green"];
colors.splice(1, 0, "blue");
console.log(colors);

// 40
let cities = ["Cairo", "Dubai", "Amman", "Doha", "Riyadh"];
cities.splice(1, 2);
console.log(cities);
