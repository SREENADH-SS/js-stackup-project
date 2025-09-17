
let employeeToDelete = null;

// Open modal when "Delete" is clicked
function openDeleteModal(id, name) {
  employeeToDelete = id;

  // Optionally show employee name in modal
  const modalBody = document.getElementById("deleteModalBody");
  modalBody.textContent = name
    ? `Are you sure you want to delete ${name}?`
    : "Are you sure you want to delete this employee?";

  const deleteModal = new bootstrap.Modal(document.getElementById("deleteModal"));
  deleteModal.show();
}

// Actual delete function
async function deleteEmployee(id) {
  const params = new URLSearchParams(window.location.search);
  const idparams = params.get("id");

  try {
    const response = await fetch(
      `http://localhost:3000/employees/${id ? id : idparams}`,
      {
        method: "DELETE",
      }
    );
 window.location.href = "/frendend/index.html";
    if (!response.ok) {
      const errorData = await response.json();
      alert(errorData.error || "Failed to delete employee");
      return;
    }

    alert("Employee deleted successfully!");
   

    // Optional: remove row instantly without reload
    const row = document.getElementById(`row-${id}`);
    if (row) row.remove();
  } catch (error) {
    console.error("Delete failed:", error);
    alert("An error occurred while deleting the employee.");
  }
}

// Handle confirm button click
document.getElementById("confirmDeleteBtn").addEventListener("click", () => {
  if (employeeToDelete) {
    deleteEmployee(employeeToDelete);
    employeeToDelete = null;
  }

  // Close modal
  const modalEl = document.getElementById("deleteModal");
  const modalInstance = bootstrap.Modal.getInstance(modalEl);
  modalInstance.hide();
});
