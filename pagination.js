
let employees = [];       // all employees from API
let filteredEmployees = []; // search results (defaults to all employees)
let currentPage = 1;
let totalPages = 1;

const tableBody = document.getElementById("tbody");
const pageSelect = document.getElementById("pageSelect");
const totalPagesSpan = document.getElementById("totalPages");
const pagination = document.getElementById("pagination");
const searchInput = document.querySelector(".search-bar input");

//  Get rowsPerPage from localStorage (or default from dropdown)
let rowsPerPage = parseInt(localStorage.getItem("rowsPerPage")) || parseInt(pageSelect.value);
pageSelect.value = rowsPerPage; // restore the selected option

// render rows
function renderTable(page) {
  const start = (page - 1) * rowsPerPage;
  const end = start + rowsPerPage;
  const pageData = filteredEmployees.slice(start, end);

  tableBody.innerHTML = "";
  pageData.forEach((render, index) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${start + index + 1}</td>
      <td>
        <div class="d-flex align-items-center">
          <img src="/dummy-employee-api/public/avatars/${render.avatar}" 
               class="profile-img me-2" alt=""/>
          <span class="text-capitalize me-2">${render.salutation}</span>  
          ${render.firstName} ${render.lastName}
        </div>
      </td>
      <td>${render.email}</td>
      <td>${render.phone}</td>
      <td>${render.gender}</td>
      <td>${render.dob}</td>
      <td>${render.country}</td>
      <td>
        <div class="dropdown">
          <button class="btn btn-light" data-bs-toggle="dropdown">...</button>
          <ul class="dropdown-menu">
            <li><a class="dropdown-item" href="profile.html?id=${render.id}">View Details</a></li>
            <li><a class="dropdown-item" href="#" onclick="editEmployee('${render.id}')">Edit</a></li>
            <li>
  <a class="dropdown-item text-danger" href="#" 
     onclick="openDeleteModal('${render.id}')">
     Delete
  </a>
</li>
          </ul> 
        </div>
      </td>
    `;
    tableBody.appendChild(tr);
  });
}

// build pagination dynamically
function buildPagination() {
  pagination.innerHTML = "";

  // prev
  const prev = document.createElement("li");
  prev.className = `page-item ${currentPage === 1 ? "disabled" : ""}`;
  prev.innerHTML = `<a class="page-link" href="#">«</a>`;
  prev.addEventListener("click", (e) => {
    e.preventDefault();
    if (currentPage > 1) updatePagination(currentPage - 1);
  });
  pagination.appendChild(prev);

  // page numbers
  for (let i = 1; i <= totalPages; i++) {
    const li = document.createElement("li");
    li.className = `page-item ${i === currentPage ? "active" : ""}`;
    li.innerHTML = `<a class="page-link" href="#">${i}</a>`;
    li.addEventListener("click", (e) => {
      e.preventDefault();
      updatePagination(i);
    });
    pagination.appendChild(li);
  }

  // next
  const next = document.createElement("li");
  next.className = `page-item ${currentPage === totalPages ? "disabled" : ""}`;
  next.innerHTML = `<a class="page-link" href="#">»</a>`;
  next.addEventListener("click", (e) => {
    e.preventDefault();
    if (currentPage < totalPages) updatePagination(currentPage + 1);
  });
  pagination.appendChild(next);
}

// update pagination + render
function updatePagination(page) {
  currentPage = page;
  renderTable(page);
  buildPagination();
}

//  rows per page change (save to localStorage)
pageSelect.addEventListener("change", (e) => {
  rowsPerPage = parseInt(e.target.value);
  localStorage.setItem("rowsPerPage", rowsPerPage); // save setting
  totalPages = Math.ceil(filteredEmployees.length / rowsPerPage);
  totalPagesSpan.textContent = `of ${filteredEmployees.length}`;
  updatePagination(1);
});

// search functionality
searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();

  filteredEmployees = employees.filter(emp => {
    return (
      `${emp.firstName} ${emp.lastName}`.toLowerCase().includes(query) ||
      (emp.email && emp.email.toLowerCase().includes(query)) ||
      (emp.phone && emp.phone.includes(query)) ||
      (emp.country && emp.country.toLowerCase().includes(query))
    );
  });

  totalPages = Math.ceil(filteredEmployees.length / rowsPerPage) || 1;
  totalPagesSpan.textContent = `of ${filteredEmployees.length}`;
  updatePagination(1);
});

// fetch employees
async function loadEmployees() {
  try {
    const res = await fetch("http://localhost:3000/employees");
    employees = await res.json();
    filteredEmployees = employees; // default

    totalPages = Math.ceil(filteredEmployees.length / rowsPerPage);
    totalPagesSpan.textContent = `of ${filteredEmployees.length}`;
    updatePagination(1);
  } catch (err) {
    console.error("Error fetching employees:", err);
  }
}

// init
loadEmployees();

