
// A) Selectors

// 1
console.log(document.getElementById("title").textContent);
console.log(document.querySelector("h1").textContent);
console.log(document.getElementsByTagName("h1")[0].textContent);

// 2
let paragraphs = document.querySelectorAll("p");
paragraphs[1].textContent = "New text for second paragraph";

// 3
let items = document.querySelectorAll(".item");
items.forEach(item => item.style.color = "blue");

// 4
console.log(document.getElementById("username").value);

// 5
let buttons = document.querySelectorAll("button");
buttons.forEach(btn => btn.style.border = "1px solid red");

// 6
let firstLi = document.querySelector("ul li:first-child");

// 7
let byAttr = document.querySelector('[data-id="5"]');

// 8
let el = document.querySelector("h1");
console.log(el.tagName);

// B) Changing Text, HTML & Styles

// 9
document.querySelector("h2").textContent = "Welcome to DOM!";

// 10
document.querySelector("div").innerHTML = "<strong>Hello</strong>";

// 11
window.onload = function() {
  document.querySelector("button").style.backgroundColor = "lightblue";
};

// 12
document.querySelectorAll("p").forEach(p => p.style.fontSize = "20px");

// 13
document.querySelector(".item").classList.add("active");

// 14
function toggleActive(element) {
  element.classList.toggle("active");
}

// 15
document.querySelector(".item").style.display = "none";

// 16
let img = document.querySelector("img");
img.src = "photo.jpg";

// C) Event Listeners

// 17
document.querySelector("button").addEventListener("click", () => {
  alert("Button clicked!");
});

// 18
document.querySelector("button").addEventListener("click", () => {
  document.querySelector("div").style.backgroundColor = "yellow";
});

// 19
let image = document.querySelector("img");
image.addEventListener("mouseover", () => image.style.transform = "scale(1.2)");
image.addEventListener("mouseout", () => image.style.transform = "scale(1)");

// 20
document.querySelector("input").addEventListener("keyup", (e) => {
  console.log(e.target.value);
});

// 21
document.querySelector("form").addEventListener("submit", (e) => {
  e.preventDefault();
});

// 22
document.querySelectorAll("li").forEach(li => {
  li.addEventListener("click", () => {
    li.style.backgroundColor = "orange";
  });
});

// 23
document.querySelector("button").addEventListener("click", function() {
  this.disabled = true;
});

// 24
document.querySelector("p").addEventListener("dblclick", function() {
  this.style.fontWeight = "bold";
});

// 25
document.addEventListener("click", (e) => {
  console.log("Clicked element:", e.target);
});

// 26
document.querySelector("input").addEventListener("keyup", (e) => {
  if (e.key === "Enter") {
    console.log("Enter pressed!");
  }
});

// D) DOM Traversing

// 27
console.log(document.querySelector("button").parentElement);

// 28
console.log(document.querySelector("ul").children);

// 29
document.querySelector("li").addEventListener("click", function() {
  console.log(this.nextElementSibling);
});

// 30
console.log(document.querySelector("p").previousElementSibling);

// 31
document.querySelector("li").addEventListener("click", function() {
  console.log("Parent:", this.parentElement);
  console.log("Children:", this.parentElement.children);
});

// 32
let node = document.querySelector(".item");
while (node !== document.body) {
  console.log(node);
  node = node.parentElement;
}

// E) Creating Elements Dynamically

// 33
let newLi = document.createElement("li");
newLi.textContent = "New Item";
document.querySelector("ul").appendChild(newLi);

// 34
let newBtn = document.createElement("button");
newBtn.textContent = "Click me";
newBtn.addEventListener("click", () => console.log("clicked"));
document.body.appendChild(newBtn);

// 35
let newDiv = document.createElement("div");
let h3 = document.createElement("h3");
h3.textContent = "Title";
let p = document.createElement("p");
p.textContent = "Paragraph text";
newDiv.appendChild(h3);
newDiv.appendChild(p);
document.body.appendChild(newDiv);

// 36
let newInput = document.createElement("input");
newInput.type = "text";
document.querySelector("form").insertBefore(newInput, document.querySelector("button"));

// 37
let firstEl = document.createElement("p");
firstEl.textContent = "I'm first";
document.querySelector(".container").prepend(firstEl);

// 38
function showNotification(message) {
  let note = document.createElement("div");
  note.textContent = message;
  document.body.appendChild(note);
  setTimeout(() => note.remove(), 3000);
}

// 39
function createCard(imgSrc, title, text) {
  let card = document.createElement("div");
  card.classList.add("card");
  card.innerHTML = `
    <img src="${imgSrc}">
    <h3>${title}</h3>
    <p>${text}</p>
    <button>Buy</button>
  `;
  document.body.appendChild(card);
}

// 40
let original = document.querySelector(".item");
let clone = original.cloneNode(true);
document.body.appendChild(clone);

// F) Advanced DOM Manipulation

// 41
function createTodo(text) {
  let li = document.createElement("li");
  li.textContent = text;

  let editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.addEventListener("click", () => {
    let newText = prompt("Edit todo:", li.firstChild.textContent);
    if (newText) li.firstChild.textContent = newText;
  });

  let deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", () => li.remove());

  li.appendChild(editBtn);
  li.appendChild(deleteBtn);
  document.querySelector("ul").appendChild(li);
}

// 42
let textarea = document.querySelector("textarea");
let counter = document.querySelector(".char-counter");
textarea.addEventListener("input", () => {
  counter.textContent = textarea.value.length + " characters";
});

// 43
document.querySelectorAll("li").forEach(li => {
  li.addEventListener("click", () => {
    document.querySelectorAll("li").forEach(l => l.classList.remove("highlight"));
    li.classList.add("highlight");
  });
});

// 44
document.querySelector(".dropdown-title").addEventListener("click", () => {
  document.querySelector(".dropdown-content").classList.toggle("open");
});

// 45
document.querySelector(".mode-switch").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// 46
function renderTable(data) {
  let table = document.createElement("table");
  data.forEach(row => {
    let tr = document.createElement("tr");
    Object.values(row).forEach(value => {
      let td = document.createElement("td");
      td.textContent = value;
      tr.appendChild(td);
    });
    table.appendChild(tr);
  });
  document.body.appendChild(table);
}
// renderTable([{name:"Ali", age:20}, {name:"Sara", age:22}]);

// 47
document.querySelectorAll(".product").forEach(product => {
  product.addEventListener("click", () => {
    document.querySelector(".details").textContent = product.dataset.details;
  });
});

// 48
let currentSlide = 0;
let slides = document.querySelectorAll(".slide");
function showSlide(index) {
  slides.forEach(s => s.style.display = "none");
  slides[index].style.display = "block";
}
document.querySelector(".next").addEventListener("click", () => {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
});
document.querySelector(".prev").addEventListener("click", () => {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
});

// 49
document.querySelector("form").addEventListener("submit", (e) => {
  let inputs = document.querySelectorAll("form input");
  let valid = true;
  inputs.forEach(input => {
    if (input.value.trim() === "") {
      input.style.border = "1px solid red";
      valid = false;
    } else {
      input.style.border = "";
    }
  });
  if (!valid) e.preventDefault();
});

// 50
document.querySelectorAll(".faq-question").forEach(q => {
  q.addEventListener("click", () => {
    q.nextElementSibling.classList.toggle("show");
  });
});

// BONUS

// 51
let clickCount = 0;
document.querySelector(".counter-btn").addEventListener("click", () => {
  clickCount++;
  console.log("Clicked", clickCount, "times");
});

// 52
document.querySelector(".add-item").addEventListener("click", () => {
  let input = document.querySelector(".item-input");
  let li = document.createElement("li");
  li.textContent = input.value;
  li.addEventListener("click", () => li.classList.toggle("strikethrough"));

  let delBtn = document.createElement("button");
  delBtn.textContent = "x";
  delBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    li.remove();
  });

  li.appendChild(delBtn);
  document.querySelector(".shopping-list").appendChild(li);
  input.value = "";
});

// 53
let box = document.querySelector(".box");
let pos = 0;
setInterval(() => {
  pos = (pos + 1) % 300;
  box.style.left = pos + "px";
}, 20);

// 54
document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab-content").forEach(c => c.style.display = "none");
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));

    document.querySelector(`#${tab.dataset.target}`).style.display = "block";
    tab.classList.add("active");
  });
});
