// ============================================================
// WEEK 5: DOM Manipulation — All Exercises
// Lessons 9 & 10
// ============================================================

// ============================================================
// LESSON 9: Understanding the DOM
// ============================================================

// — Task 9.1: Selecting Elements —
console.log("=== TASK 9.1: Selecting Elements ===");

const header = document.getElementById("main-header");
console.log("getElementById:", header);

const contents = document.getElementsByClassName("content");
console.log("getElementsByClassName:", contents);

const paragraphs = document.getElementsByTagName("p");
console.log("getElementsByTagName:", paragraphs);

const firstLink = document.querySelector(".nav-link");
console.log("querySelector (first .nav-link):", firstLink);

const allLinks = document.querySelectorAll(".nav-link");
console.log("querySelectorAll (.nav-link count):", allLinks.length);

// Practice selections
const h1 = document.querySelector("h1");
console.log("h1:", h1.textContent);

const contactForm = document.getElementById("contact-form");
console.log("contact-form:", contactForm);

const emailInput = document.getElementById("email");
console.log("email input:", emailInput);

const navItems = document.querySelectorAll(".nav-list li");
console.log("nav list items:", navItems.length);

const lastParagraph = document.querySelector(".content:last-of-type");
console.log("last paragraph:", lastParagraph?.textContent);

// — Task 9.2: Traversing the DOM —
console.log("\n=== TASK 9.2: Traversing the DOM ===");

const nav = document.querySelector("nav");
console.log("nav.parentElement:", nav.parentElement.tagName);
console.log("nav.firstElementChild:", nav.firstElementChild.tagName);

const article = document.querySelector("article");
console.log("article.nextElementSibling:", article.nextElementSibling?.tagName);
console.log("article.previousElementSibling:", article.previousElementSibling);

const navLinksInNav = nav.querySelectorAll("a");
console.log("links inside nav:", navLinksInNav.length);

// Nav-link parent li
const firstNavLink = document.querySelector(".nav-link");
console.log("first nav-link parent:", firstNavLink.parentElement.tagName);

// ul children
const ul = document.querySelector(".nav-list");
console.log("ul children count:", ul.children.length);

// Footer up to body
const footer = document.querySelector("footer");
console.log("footer → parent:", footer.parentElement.tagName);
console.log("footer → grandparent:", footer.parentElement.parentElement.tagName);

// — Task 9.3: Modifying Content —
console.log("\n=== TASK 9.3: Modifying Content ===");

// textContent
const articleTitle = document.querySelector(".title");
console.log("Original title:", articleTitle.textContent);
articleTitle.textContent = "Updated Article Title";
console.log("Updated title:", articleTitle.textContent);

// innerHTML
const firstContent = document.querySelector(".content");
firstContent.innerHTML = "This paragraph was <strong>updated</strong> with innerHTML.";

// Attributes
const link = document.querySelector(".nav-link");
console.log("href before:", link.getAttribute("href"));
link.setAttribute("href", "https://example.com");
console.log("href after:", link.getAttribute("href"));
console.log("has target?", link.hasAttribute("target"));

// Data attributes
article.dataset.id = "101";
article.dataset.category = "tech";
console.log("data-id:", article.dataset.id);
console.log("data-category:", article.dataset.category);

// Styles
const container = document.querySelector(".container");
container.style.borderColor = "#58a6ff";
container.style.borderRadius = "8px";

// — Task 9.4: Adding & Removing Elements —
console.log("\n=== TASK 9.4: Adding & Removing Elements ===");

// Create and append new paragraph
const newParagraph = document.createElement("p");
newParagraph.textContent = "This paragraph was dynamically created!";
newParagraph.className = "content highlight";
newParagraph.style.color = "#000";
article.appendChild(newParagraph);
console.log("Added new paragraph to article");

// Clone a nav item
const navItem = document.querySelector(".nav-link").parentElement;
const clone = navItem.cloneNode(true);
clone.querySelector("a").textContent = "New Link";
clone.querySelector("a").href = "/new";
document.querySelector(".nav-list").appendChild(clone);
console.log("Cloned and added nav item");

// addNavItem function
function addNavItem(text, href) {
const li = document.createElement("li");
const a = document.createElement("a");
a.className = "nav-link";
a.textContent = text;
a.href = href;
li.appendChild(a);
document.querySelector(".nav-list").appendChild(li);
console.log(`Added nav item: ${text}`);
}

addNavItem("Blog", "/blog");
addNavItem("Portfolio", "/portfolio");

// ============================================================
// LESSON 10: Events & User Interaction
// ============================================================

// — Task 10.1: Event Listeners —
console.log("\n=== TASK 10.1: Event Listeners ===");

// Click Counter
const counterSection = document.createElement("section");
counterSection.style.cssText = "margin-top:1.5rem;padding:1rem;border:1px solid #30363d;border-radius:6px;”;
counterSection.innerHTML = `

  <h2 style="color:#58a6ff;margin-bottom:0.8rem">Click Counter</h2>
  <div id="counter-display" style="font-size:2rem;color:#f0883e;margin-bottom:0.8rem">0</div>
  <button id="btn-plus">+ Increase</button>
  <button id="btn-minus" style="background:#da3633">− Decrease</button>
  <button id="btn-reset" style="background:#6e7681">↺ Reset</button>
`;
document.querySelector("main").appendChild(counterSection);

let count = 0;
const counterDisplay = document.getElementById("counter-display");

document.getElementById("btn-plus").addEventListener("click", () => {
count++;
counterDisplay.textContent = count;
});

document.getElementById("btn-minus").addEventListener("click", () => {
if (count > 0) count--;
counterDisplay.textContent = count;
});

document.getElementById("btn-reset").addEventListener("click", () => {
count = 0;
counterDisplay.textContent = count;
});

console.log("Click counter created");

// — Task 10.2: The Event Object —
console.log("\n=== TASK 10.2: The Event Object ===");

// Log click info on header
header.addEventListener("click", function(event) {
console.log("Clicked target:", event.target.tagName);
console.log("Event type:", event.type);
console.log("Position:", event.clientX, event.clientY);
});

// Keyboard shortcuts
document.addEventListener("keydown", function(event) {
// Ctrl+S → show saved message
if (event.ctrlKey && event.key === "s") {
event.preventDefault();
const msg = document.getElementById("form-msg");
msg.textContent = "✓ Saved!";
setTimeout(() => msg.textContent = "", 2000);
console.log("Ctrl+S pressed — prevented default save dialog");
}

// Escape → clear form inputs
if (event.key === "Escape") {
document.getElementById("name").value = "";
document.getElementById("email").value = "";
console.log("Escape pressed — form cleared");
}

// Ctrl+Enter → submit form
if (event.ctrlKey && event.key === "Enter") {
document.getElementById("contact-form").dispatchEvent(new Event("submit"));
console.log("Ctrl+Enter → form submitted");
}
});

// — Task 10.3: Event Bubbling & Delegation —
console.log("\n=== TASK 10.3: Event Bubbling & Delegation ===");

// Bubbling demo (log to console)
const bubblingSection = document.createElement("section");
bubblingSection.style.cssText = "margin-top:1.5rem;padding:1rem;border:1px solid #30363d;border-radius:6px;";
bubblingSection.innerHTML = `

  <h2 style="color:#58a6ff;margin-bottom:0.5rem">Event Bubbling Demo</h2>
  <p style="font-size:0.8rem;color:#6e7681;margin-bottom:0.8rem">Click each box and watch console</p>
  <div id="grandparent" style="background:#161b22;padding:1rem;border:1px solid #f0883e;border-radius:4px;cursor:pointer">
    Grandparent
    <div id="parent-div" style="background:#0d1117;padding:1rem;margin-top:0.5rem;border:1px solid #58a6ff;border-radius:4px">
      Parent
      <div id="child-div" style="background:#161b22;padding:1rem;margin-top:0.5rem;border:1px solid #3fb950;border-radius:4px">
        Child (click me!)
      </div>
    </div>
  </div>
`;
document.querySelector("main").appendChild(bubblingSection);

document.getElementById("grandparent").addEventListener("click", (e) => {
console.log("🟠 Grandparent clicked (bubbled)");
});
document.getElementById("parent-div").addEventListener("click", (e) => {
console.log("🔵 Parent clicked (bubbled)");
});
document.getElementById("child-div").addEventListener("click", (e) => {
console.log("🟢 Child clicked first");
});

// Delegated task list
const delegatedSection = document.createElement("section");
delegatedSection.style.cssText = "margin-top:1.5rem;padding:1rem;border:1px solid #30363d;border-radius:6px;";
delegatedSection.innerHTML = `

  <h2 style="color:#58a6ff;margin-bottom:0.8rem">Delegated Task List</h2>
  <div style="display:flex;gap:0.5rem;margin-bottom:0.8rem">
    <input id="delegate-input" type="text" placeholder="Add a task...">
    <button id="delegate-add">Add</button>
  </div>
  <ul id="delegate-list" style="list-style:none;padding:0"></ul>
`;
document.querySelector("main").appendChild(delegatedSection);

// ONE event listener on parent ul
document.getElementById("delegate-list").addEventListener("click", function(event) {
if (event.target.classList.contains("delegate-item-text")) {
event.target.parentElement.classList.toggle("done");
event.target.style.textDecoration =
event.target.parentElement.classList.contains("done") ? "line-through" : "none";
event.target.style.color =
event.target.parentElement.classList.contains("done") ? "#6e7681" : "#c9d1d9";
}
if (event.target.classList.contains("delegate-delete")) {
event.target.parentElement.remove();
}
});

document.getElementById("delegate-add").addEventListener("click", () => {
const val = document.getElementById("delegate-input").value.trim();
if (!val) return;
const li = document.createElement("li");
li.style.cssText = "display:flex;justify-content:space-between;align-items:center;padding:0.4rem 0;border-bottom:1px solid #21262d;";
li.innerHTML = `<span class="delegate-item-text" style="cursor:pointer">${val}</span> <button class="delegate-delete" style="background:#da3633;padding:0.2rem 0.6rem;font-size:0.75rem">✕</button>`;
document.getElementById("delegate-list").appendChild(li);
document.getElementById("delegate-input").value = "";
});

// — Task 10.4: Form Handling —
console.log("\n=== TASK 10.4: Form Handling ===");

const nameInput = document.getElementById("name");
const emailInput2 = document.getElementById("email");
const formMsg = document.getElementById("form-msg");

function showError(input, message) {
input.classList.add("error");
input.title = message;
input.placeholder = message;
}
function clearError(input, originalPlaceholder) {
input.classList.remove("error");
input.placeholder = originalPlaceholder;
input.title = "";
}

nameInput.addEventListener("input", function(event) {
if (event.target.value.length < 2 && event.target.value.length > 0) {
showError(nameInput, "Min 2 characters");
} else {
clearError(nameInput, "Name");
}
});

emailInput2.addEventListener("input", function(event) {
const emailRegex = /^[^\s@]+@[^\s@]+.[^\s@]+$/;
if (event.target.value && !emailRegex.test(event.target.value)) {
showError(emailInput2, "Invalid email");
} else {
clearError(emailInput2, "Email");
}
});

document.getElementById("contact-form").addEventListener("submit", function(event) {
event.preventDefault();
const name = nameInput.value.trim();
const email = emailInput2.value.trim();
const emailRegex = /^[^\s@]+@[^\s@]+.[^\s@]+$/;

if (name.length < 2) { showError(nameInput, "Min 2 characters"); return; }
if (!emailRegex.test(email)) { showError(emailInput2, "Invalid email"); return; }

formMsg.textContent = `✓ Submitted! Name: ${name}, Email: ${email}`;
formMsg.style.color = "#3fb950";
console.log("Form submitted:", { name, email });
document.getElementById("contact-form").reset();
setTimeout(() => formMsg.textContent = "", 3000);
});

// ============================================================
// DAILY CHALLENGES
// ============================================================

// Day 1: Color Changer
const colorSection = document.createElement("section");
colorSection.style.cssText = "margin-top:1.5rem;padding:1rem;border:1px solid #30363d;border-radius:6px;";
colorSection.innerHTML = `<h2 id="color-h2" style="color:#58a6ff">Day 1: Color Changer</h2> <button id="color-btn">🎨 Randomize Heading Colors</button>`;
document.querySelector("main").appendChild(colorSection);

document.getElementById("color-btn").addEventListener("click", () => {
const headings = document.querySelectorAll("h1, h2, h3");
headings.forEach(h => {
const color = "#" + Math.floor(Math.random() * 0xFFFFFF).toString(16).padStart(6, "0");
h.style.color = color;
});
});

// Day 2: Dynamic Element Creator
const dynamicSection = document.createElement("section");
dynamicSection.style.cssText = "margin-top:1.5rem;padding:1rem;border:1px solid #30363d;border-radius:6px;";
dynamicSection.innerHTML = `<h2 style="color:#58a6ff">Day 2: Dynamic Element Creator</h2>
<button id="add-para-btn">+ Add Paragraph</button>

  <div id="para-container" style="margin-top:0.8rem"></div>`;
document.querySelector("main").appendChild(dynamicSection);

let paraCount = 0;
document.getElementById("add-para-btn").addEventListener("click", () => {
paraCount++;
const p = document.createElement("p");
p.style.cssText = "display:flex;justify-content:space-between;align-items:center;padding:0.4rem 0.8rem;background:#161b22;border-radius:4px;margin-bottom:0.4rem;";
p.innerHTML = `<span>Paragraph #${paraCount}</span> <button class="del-para" style="background:#da3633;padding:0.2rem 0.6rem;font-size:0.75rem">Delete</button>`;
p.querySelector(".del-para").addEventListener("click", () => p.remove());
document.getElementById("para-container").appendChild(p);
});

// Day 3: Image Toggle
const imgSection = document.createElement("section");
imgSection.style.cssText = "margin-top:1.5rem;padding:1rem;border:1px solid #30363d;border-radius:6px;";
imgSection.innerHTML = `<h2 style="color:#58a6ff">Day 3: Image Remover / Toggle</h2> <img id="demo-img" src="https://picsum.photos/200/80" alt="demo" style="display:block;margin:0.5rem 0;border-radius:4px;"> <button id="toggle-img-btn">🙈 Hide Image</button>`;
document.querySelector("main").appendChild(imgSection);

let imgVisible = true;
document.getElementById("toggle-img-btn").addEventListener("click", () => {
const img = document.getElementById("demo-img");
imgVisible = !imgVisible;
img.style.display = imgVisible ? "block" : "none";
document.getElementById("toggle-img-btn").textContent = imgVisible ? "🙈 Hide Image" : "👁 Show Image";
});

// Day 4: Content Copier
const copySection = document.createElement("section");
copySection.style.cssText = "margin-top:1.5rem;padding:1rem;border:1px solid #30363d;border-radius:6px;";
copySection.innerHTML = `<h2 style="color:#58a6ff">Day 4: Content Copier</h2>

  <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-top:0.8rem">
    <div id="source-div" style="background:#161b22;padding:0.8rem;border-radius:4px;border:1px solid #30363d">
      <strong style="color:#f0883e">Source</strong>
      <p style="margin-top:0.4rem">This is the source content to copy!</p>
    </div>
    <div id="target-div" style="background:#161b22;padding:0.8rem;border-radius:4px;border:1px dashed #58a6ff">
      <strong style="color:#58a6ff">Target</strong>
      <p style="color:#6e7681;margin-top:0.4rem">Content will appear here...</p>
    </div>
  </div>
  <button id="copy-btn" style="margin-top:0.8rem">📋 Copy Content</button>`;
document.querySelector("main").appendChild(copySection);

document.getElementById("copy-btn").addEventListener("click", () => {
const source = document.getElementById("source-div");
const target = document.getElementById("target-div");
target.innerHTML = source.innerHTML.replace("Source", "Target (Copied)");
});

// Day 5: Dark Mode Toggle
const darkSection = document.createElement("section");
darkSection.style.cssText = "margin-top:1.5rem;padding:1rem;border:1px solid #30363d;border-radius:6px;";
darkSection.innerHTML = `<h2 style="color:#58a6ff">Day 5: Dark Mode Toggle</h2> <button id="dark-toggle">☀️ Switch to Light Mode</button>`;
document.querySelector("main").appendChild(darkSection);

let isDark = true;
document.getElementById("dark-toggle").addEventListener("click", () => {
isDark = !isDark;
document.body.style.transition = "background 0.3s, color 0.3s";
document.body.style.background = isDark ? "#0d1117" : "#ffffff";
document.body.style.color = isDark ? "#c9d1d9" : "#1a1a1a";
document.getElementById("dark-toggle").textContent = isDark ? "☀️ Switch to Light Mode" : "🌙 Switch to Dark Mode";
});

console.log("All exercises loaded!");