let students = [];

function capitalize(name) {
  return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
}

function addStudent() {
  const nameInput = document.getElementById("studentName");
  const gradeInput = document.getElementById("studentGrade");

  const nameError = document.getElementById("nameError");
  const gradeError = document.getElementById("gradeError");

  nameError.textContent = "";
  gradeError.textContent = "";

  let name = nameInput.value.trim();
  let grade = Number(gradeInput.value);

  if (name === "") {
    nameError.textContent = "Student name is required";
    return;
  }

  name = capitalize(name);

  if (students.some((s) => s.name === name)) {
    nameError.textContent = "Student name already exists";
    return;
  }

  if (isNaN(grade) || grade < 0 || grade > 100) {
    gradeError.textContent = "Grade must be between 0 and 100";
    return;
  }

  students.push({ name, grade });
  renderTable(students);

  nameInput.value = "";
  gradeInput.value = "";
}

function renderTable(data) {
  const tbody = document.getElementById("tableBody");
  tbody.innerHTML = "";

  data.forEach((student, index) => {
    const tr = document.createElement("tr");
    tr.className = student.grade >= 60 ? "success" : "failed";

    tr.innerHTML = `
      <td>${student.name}</td>
      <td>${student.grade}</td>
      <td><button onclick="deleteStudent(${index})">🗑</button></td>
    `;

    tbody.appendChild(tr);
  });
}

function deleteStudent(index) {
  students.splice(index, 1);
  filterTable();
}

function sortTable() {
  const sortValue = document.getElementById("sort").value;

  if (sortValue === "name") {
    students.sort((a, b) => a.name.localeCompare(b.name));
  } else {
    students.sort((a, b) => a.grade - b.grade);
  }

  filterTable();
}

function filterTable() {
  const filterValue = document.getElementById("filter").value;

  let filtered = students;

  if (filterValue === "success") {
    filtered = students.filter((s) => s.grade >= 60);
  } else if (filterValue === "failed") {
    filtered = students.filter((s) => s.grade < 60);
  }

  renderTable(filtered);
}

// -----------------------------------
const container = document.querySelector(".container2");

container.addEventListener("click", function (e) {
  if (!e.target.classList.contains("box")) return;
  if (e.target.classList.contains("disabled")) return;

  e.target.classList.add("disabled");

  const clone = e.target.cloneNode(true);
  clone.classList.remove("disabled");

  container.appendChild(clone);
});

// -----------------------------------
const egg = document.getElementById("egg");
const basket = document.getElementById("basket");
const game = document.querySelector(".game");

let eggTop = 0;
let basketLeft = 160;

const fallInterval = setInterval(() => {
  eggTop += 5;
  egg.style.top = eggTop + "px";

  const eggRect = egg.getBoundingClientRect();
  const basketRect = basket.getBoundingClientRect();

  // catch egg
  if (
    eggRect.bottom >= basketRect.top &&
    eggRect.left >= basketRect.left &&
    eggRect.right <= basketRect.right
  ) {
    egg.style.display = "none";
    clearInterval(fallInterval);
  }

  // hit ground
  if (eggTop >= 450) {
    egg.textContent = "💥";
    clearInterval(fallInterval);
  }
}, 50);

// move basket
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft" && basketLeft > 0) {
    basketLeft -= 20;
  }
  if (e.key === "ArrowRight" && basketLeft < 350) {
    basketLeft += 20;
  }
  basket.style.left = basketLeft + "px";
});
