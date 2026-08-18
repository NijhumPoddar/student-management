const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");
const search = document.getElementById("search");
const count = document.getElementById("count");
const empty = document.getElementById("empty");

let students = JSON.parse(localStorage.getItem("students")) || [];

function save(){ localStorage.setItem("students", JSON.stringify(students)); }

function render(){
  const term = search.value.toLowerCase().trim();
  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(term) || s.studentId.toLowerCase().includes(term)
  );
  table.innerHTML = "";
  filtered.forEach((s,index)=>{
    const row = document.createElement("tr");
    row.innerHTML = `<td>${index+1}</td><td>${escapeHtml(s.name)}</td>
      <td>${escapeHtml(s.studentId)}</td><td>${escapeHtml(s.department)}</td>
      <td>${escapeHtml(s.email)}</td>
      <td><button class="delete" onclick="deleteStudent('${s.id}')">Delete</button></td>`;
    table.appendChild(row);
  });
  count.textContent = `${students.length} student${students.length===1?"":"s"}`;
  empty.style.display = filtered.length ? "none" : "block";
}

function escapeHtml(value){
  return value.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
}

form.addEventListener("submit", e=>{
  e.preventDefault();
  const student = {
    id: Date.now().toString(),
    name: document.getElementById("name").value.trim(),
    studentId: document.getElementById("studentId").value.trim(),
    department: document.getElementById("department").value.trim(),
    email: document.getElementById("email").value.trim()
  };
  students.push(student);
  save(); form.reset(); render();
});

function deleteStudent(id){
  students = students.filter(s=>s.id !== id);
  save(); render();
}

search.addEventListener("input", render);
render();
