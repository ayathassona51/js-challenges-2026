// A) JSON.parse()

// 1
let data = '{"name":"John","age":30}';
let obj1 = JSON.parse(data);
console.log(obj1.name);

// 2
let studentsJSON = '[{"name":"Ali"}, {"name":"Lina"}]';
let students = JSON.parse(studentsJSON);
students.forEach(s => console.log(s.name));

// 3
let info = '{"user":{"name":"Sara","scores":{"math":90}}}';
let infoObj = JSON.parse(info);
console.log(infoObj.user.scores.math);

// 4
let badJSON = '{name:"Ali", age:20}'; // invalid - keys must be in quotes
try {
  JSON.parse(badJSON);
} catch (e) {
  console.log("Invalid JSON:", e.message);
}
// fixed:
let fixedJSON = '{"name":"Ali", "age":20}';
console.log(JSON.parse(fixedJSON));

// 5
let personStr = '{"name":"Adam","age":22}';
let personObj = JSON.parse(personStr);
personObj.age = 30;
console.log(personObj);

// 6
let boolNullJSON = '{"active":true,"data":null}';
let boolNullObj = JSON.parse(boolNullJSON);
console.log(boolNullObj.active, typeof boolNullObj.active); // true "boolean"
console.log(boolNullObj.data, typeof boolNullObj.data);     // null "object"

// 7
let gradesJSON = '{"grades":[50, 60, 70]}';
let gradesObj = JSON.parse(gradesJSON);
let total = gradesObj.grades.reduce((sum, g) => sum + g, 0);
console.log(total); // 180

// 8
let productsJSON = '{"products":[{"name":"A","price":30},{"name":"B","price":80}]}';
let productsObj = JSON.parse(productsJSON);
productsObj.products
  .filter(p => p.price > 50)
  .forEach(p => console.log(p.name));

// 9
let dateJSON = '{"created":"2024-01-10"}';
let dateObj = JSON.parse(dateJSON);
let createdDate = new Date(dateObj.created);
console.log(createdDate);

// 10
let tasksJSON = '{"tasks":["Buy milk","Clean room","Study JS"]}';
let tasksObj = JSON.parse(tasksJSON);
let ul = document.createElement("ul");
tasksObj.tasks.forEach(task => {
  let li = document.createElement("li");
  li.textContent = task;
  ul.appendChild(li);
});
document.body.appendChild(ul);

// B) JSON.stringify()

// 11
let user = { name: "Mona", age: 28 };
let userJSON = JSON.stringify(user);
console.log(userJSON);

// 12
let skillsObj = { skills: ["JS", "HTML", "CSS"] };
console.log(JSON.stringify(skillsObj));

// 13
let settings = { theme: "dark", lang: "en" };
localStorage.setItem("settings", JSON.stringify(settings));

// 14
let account = { username: "admin", password: "1234" };
let safeJSON = JSON.stringify(account, (key, value) => {
  if (key === "password") return undefined;
  return value;
});
console.log(safeJSON);

// 15
let eventObj = { title: "Meeting", date: new Date() };
console.log(JSON.stringify(eventObj));
// لاحظ: التاريخ بينحول تلقائيًا لنص بصيغة ISO string

// 16
let obj16 = { name: "Test", action: function() { return 5; } };
console.log(JSON.stringify(obj16));
// النتيجة: {"name":"Test"} - الدوال تُتجاهل تمامًا عند التحويل لـ JSON

// 17
let readable = { name: "Ali", age: 20 };
console.log(JSON.stringify(readable, null, 2));

// 18
let invoice = { item: "Laptop", price: 1200, buyer: "Ahmad" };
let invoiceStr = JSON.stringify(invoice);
console.log(invoiceStr.length);

// 19
let currentUser = { name: "Lina" };
let tasksArr = ["Task1", "Task2"];
let combined = { user: currentUser, tasks: tasksArr };
console.log(JSON.stringify(combined));

// 20
let bigObj = { a: 1, b: { c: 2, d: [1, 2, 3] } };
let bigStr = JSON.stringify(bigObj);
let bigParsed = JSON.parse(bigStr);
let pre = document.createElement("pre");
pre.textContent = JSON.stringify(bigParsed, null, 2);
document.body.appendChild(pre);

// C) JSON + APIs

// 21
fetch("https://jsonplaceholder.typicode.com/users")
  .then(res => res.json())
  .then(users => users.forEach(u => console.log(u.name)));

// 22
fetch("https://jsonplaceholder.typicode.com/posts/1")
  .then(res => res.json())
  .then(post => {
    let h2 = document.createElement("h2");
    h2.textContent = post.title;
    document.body.appendChild(h2);
  });

// 23
fetch("https://jsonplaceholder.typicode.com/todos")
  .then(res => res.json())
  .then(todos => {
    let completed = todos.filter(t => t.completed === true);
    console.log(completed);
  });

// 24
fetch("https://jsonplaceholder.typicode.com/photos")
  .then(res => res.json())
  .then(photos => {
    let img = document.createElement("img");
    img.src = photos[0].url;
    document.body.appendChild(img);
  });

// 25
fetch("https://jsonplaceholder.typicode.com/posts", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ title: "New Post", body: "Content here", userId: 1 })
})
  .then(res => res.json())
  .then(data => console.log(data));

// 26
fetch("https://jsonplaceholder.typicode.com/users/1")
  .then(res => res.json())
  .then(user => {
    let card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `<h3>${user.name}</h3><p>${user.email}</p>`;
    document.body.appendChild(card);
  });

// 27
fetch("https://jsonplaceholder.typicode.com/comments")
  .then(res => res.json())
  .then(comments => {
    let first5 = comments.slice(0, 5);
    console.log(first5);
  });

// 28
document.querySelector("button").addEventListener("click", () => {
  fetch("https://jsonplaceholder.typicode.com/posts/1")
    .then(res => res.json())
    .then(post => {
      let pre = document.createElement("pre");
      pre.textContent = JSON.stringify(post, null, 2);
      document.body.appendChild(pre);
    });
});

// 29
fetch("https://jsonplaceholder.typicode.com/posts/1")
  .then(res => res.json())
  .then(post => {
    console.log(JSON.stringify(post, null, 2));
  });

// 30
fetch("https://jsonplaceholder.typicode.com/products") // مثال - غيّر الرابط لـ API حقيقي فيه products
  .then(res => res.json())
  .then(products => {
    let table = document.createElement("table");
    products.forEach(p => {
      let tr = document.createElement("tr");
      tr.innerHTML = `<td>${p.name}</td><td>${p.price}</td>`;
      table.appendChild(tr);
    });
    document.body.appendChild(table);
  });

// 31
async function getData() {
  try {
    let res = await fetch("https://jsonplaceholder.typicode.com/invalid-endpoint");
    let data = await res.json();
    console.log(data);
  } catch (error) {
    console.log("Error fetching or parsing JSON:", error.message);
  }
}
getData();

// 32
fetch("https://jsonplaceholder.typicode.com/users")
  .then(res => res.json())
  .then(users => {
    let searchTerm = "Leanne";
    let results = users.filter(u => u.name.includes(searchTerm));
    results.forEach(u => console.log(u.name));
  });

// BONUS

// 33 - form data to localStorage
let formData = { username: "ayat", email: "ayat@test.com" };
localStorage.setItem("formData", JSON.stringify(formData));
let retrieved = JSON.parse(localStorage.getItem("formData"));
console.log(retrieved);

// 34
fetch("https://jsonplaceholder.typicode.com/users/1")
  .then(res => res.json())
  .then(user => {
    let extra = { theme: "dark", language: "en" };
    let dashboardData = { ...user, ...extra };
    console.log(dashboardData);
  });

// 35 - رسم بياني بدون مكتبات (باستخدام DOM فقط)
fetch("https://jsonplaceholder.typicode.com/users")
  .then(res => res.json())
  .then(users => {
    let chart = document.createElement("div");
    chart.style.display = "flex";
    chart.style.alignItems = "flex-end";
    chart.style.gap = "5px";

    users.forEach(u => {
      let bar = document.createElement("div");
      bar.style.width = "20px";
      bar.style.height = (u.id * 10) + "px";
      bar.style.backgroundColor = "steelblue";
      chart.appendChild(bar);
    });

    document.body.appendChild(chart);
  });
