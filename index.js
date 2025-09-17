const popupform = () => {
  document.getElementById("popup-form").style.display = "block";
  document.getElementById("overlap").style.display = "block";
  document.getElementById("upload-box").style.display = "block";
  document.getElementById("addText").style.display = "block";
  document.getElementById("editText").style.display = "none";
};
const closeButton = () => {
   window.location.href = "/frendend/index.html";
  document.getElementById("employeeForm").reset();
  document.getElementById("popup-form").style.display = "none";
  document.getElementById("overlap").style.display = "none";
  document.getElementById("avatarPreview").style.display = "none";
  document.getElementById("chage-btn").style.display = "none";
  document.getElementById("addText").style.display = "none";
  document.getElementById("View").style.display = "none";
  
};
function viewDetails(button) {
  const id = button.getAttribute("data-id");
  if (id) {
    window.location.href = `viewDetails.html?id=${id}`;
  }
}

window.onload = function () {
  const params = new URLSearchParams(window.location.search);
  const editId = params.get("id");
  if (editId) {
    editEmployee(editId);
  }
};
