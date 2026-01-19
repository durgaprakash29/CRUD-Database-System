let students = JSON.parse(localStorage.getItem("students")) || [];

function display(list = students) {
  let html = "";
  list.forEach((s, i) => {
    html += `
      <tr>
        <td>${s.name}</td>
        <td>${s.roll}</td>
        <td>${s.dept}</td>
        <td>
          <button class="action-btn edit" onclick="edit(${i})">Edit</button>
          <button class="action-btn delete" onclick="remove(${i})">Delete</button>
        </td>
      </tr>
    `;
  });
  document.getElementById("data").innerHTML = html;
}

display();

function save() {
  let name = val("name");
  let roll = val("roll");
  let dept = val("dept");
  let index = document.getElementById("editIndex").value;

  if (!name || !roll || !dept) {
    alert("Fill all fields");
    return;
  }

  if (index === "") {
    students.push({ name, roll, dept });
  } else {
    students[index] = { name, roll, dept };
    document.getElementById("editIndex").value = "";
  }

  localStorage.setItem("students", JSON.stringify(students));
  clearForm();
  display();
}

function edit(i) {
  document.getElementById("name").value = students[i].name;
  document.getElementById("roll").value = students[i].roll;
  document.getElementById("dept").value = students[i].dept;
  document.getElementById("editIndex").value = i;
}

function remove(i) {
  if (confirm("Delete this record?")) {
    students.splice(i, 1);
    localStorage.setItem("students", JSON.stringify(students));
    display();
  }
}

function search() {
  let key = document.getElementById("search").value.toLowerCase();
  let filtered = students.filter(s =>
    s.name.toLowerCase().includes(key) ||
    s.roll.toLowerCase().includes(key) ||
    s.dept.toLowerCase().includes(key)
  );
  display(filtered);
}

function clearForm() {
  document.getElementById("name").value = "";
  document.getElementById("roll").value = "";
  document.getElementById("dept").value = "";
}

function val(id) {
  return document.getElementById(id).value;
}
