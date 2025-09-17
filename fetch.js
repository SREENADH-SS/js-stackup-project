async function loadAndDisplayEmployees() {
  try {
    const response = await fetch("http://localhost:3000/employees");
    if (!response.ok) throw new Error("Failed to fetch employee data.");
    const datas = await response.json();
    const tbody = document.getElementById("tbody");
    tbody.innerHTML = "";

    datas.forEach((render, index) => {
  

      const tr =document.createElement("tr");
      tr.innerHTML = `
        <td>${index+1}</td>
        <td>
          <div class="d-flex align-items-center">
         
            <img src="/dummy-employee-api/public/avatars/${
              render.avatar
            }" class="profile-img me-2" alt=""/>
           <span class="text-capitalize me-2">
           ${render.salutation}
           </span>  ${render.firstName} ${render.lastName}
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
              <li>
<a class="dropdown-item" href="profile.html?id=${render.id}">View Details</a>

              </li>
                <a class="dropdown-item" href="#" onclick="editEmployee('${render.id}')">Edit</a>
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
    tbody.appendChild(tr);
    });
  } catch (error) {
    console.error("Error loading employee data:", error);
  }
}

// Call when the DOM is ready

loadAndDisplayEmployees();
