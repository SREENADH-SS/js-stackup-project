async function loadProfile() {
  const params = new URLSearchParams(window.location.search);
  const id = new URLSearchParams(window.location.search).get("id");

  if (!id) {
    alert("No employee ID provided");
    return;
  }

  try {
    const response = await fetch(`http://localhost:3000/employees/${id}`);
    if (!response.ok) throw new Error("Employee not found");
    const emp = await response.json();

    // Inject values
    document.getElementById(
      "avatar"
    ).src = `/dummy-employee-api/public/avatars/${emp.avatar}`;
    document.getElementById(
      "full-name"
    ).textContent = `${emp.salutation} ${emp.firstName} ${emp.lastName}`;
    document.getElementById("email").textContent = emp.email;
    document.getElementById("gender").textContent = emp.gender;
    document.getElementById("dob").textContent = emp.dob;
    document.getElementById("phone").textContent = emp.phone;
    document.getElementById("qualification").textContent =
      emp.qualifications || "N/A";
    document.getElementById("address").textContent = emp.address || "N/A";
    document.getElementById("username").textContent = emp.username || "N/A";

    // Optional: Calculate age
    const [day, month, year] = emp.dob.split("-");
    const birthYear = parseInt(year);
    const currentYear = new Date().getFullYear();
    document.getElementById("age").textContent = currentYear - birthYear;
  } catch (error) {
    console.error("Error loading profile:", error);
  }
}

document.addEventListener("DOMContentLoaded", loadProfile);
  
     

