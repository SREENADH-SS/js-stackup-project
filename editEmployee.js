// initial hide
document.getElementById("popup-form").style.display = "none";
document.getElementById("editText").style.display = "none";
document.getElementById("saveBtn").innerText = "Add Employee";

async function editEmployee(id) {
  // Show edit UI
  document.getElementById("editText").style.display = "block";
  document.getElementById("popup-form").style.display = "block";
  document.getElementById("upload-box").style.display = "none";
  document.getElementById("avatarPreview").style.display = "block";
  document.getElementById("chage-btn").style.display = "block"; // keep your existing id
  document.getElementById("addText").style.display = "none";
  document.getElementById("saveBtn").innerText = "Save Change";

  try {
    const response = await fetch("http://localhost:3000/employees");
    if (!response.ok) throw Error("FAILED TO FETCH EMPLOYEES");

    const employees = await response.json();

    // Coerce types to be safe
    const render = employees.find((emp) => String(emp.id) === String(id));
    if (!render) {
      alert("Employee not found");
      return;
    }

    // Fill form fields
    document.getElementById("employeeId").value = render.id;
    document.getElementById("salutation").value = render.salutation || "";
    document.getElementById("first-name").value = render.firstName || "";
    document.getElementById("last-name").value = render.lastName || "";
    document.getElementById("email").value = render.email || "";
    document.getElementById("number").value = render.phone || "";

    // render.dob assumed "DD-MM-YYYY" -> convert to "YYYY-MM-DD" for <input type="date">
    if (render.dob) {
      const parts = render.dob.split("-");
      if (parts.length === 3) {
        const [dd, mm, yyyy] = parts;
        document.getElementById("dob").value = `${yyyy}-${mm}-${dd}`;
      }
    }

    const genderInput = document.querySelector(
      `input[name="gender"][value="${render.gender}"]`
    );
    if (genderInput) genderInput.checked = true;

    document.getElementById("qualification").value =
      render.qualifications || "";
    document.getElementById("address").value = render.address || "";
    document.getElementById("city").value = render.city || "";
    document.getElementById("pin").value = render.pin || "";
    document.getElementById("state").value = render.state || "";
    document.getElementById("country").value = render.country || "";
    document.getElementById("username").value = render.username || "";
    document.getElementById("password").value = render.password || "";

    // Avatar
    const avatarEl = document.getElementById("avatarPreview");
    avatarEl.src = `http://localhost:3000/employees/${
      render.id
    }/avatar?ts=${Date.now()}`;

    // IMPORTANT: Reuse the SAME file input the submit handler reads ("imageImg")
    const imageInput = document.getElementById("imageImg");
    const changeBtn = document.getElementById("chage-btn"); // if your real id is "change-btn", update here

    if (changeBtn && imageInput) {
      changeBtn.onclick = () => imageInput.click();

      imageInput.onchange = function () {
        const f = this.files && this.files[0];
        if (f) {
          const reader = new FileReader();
          reader.onload = (e) => (avatarEl.src = e.target.result);
          reader.readAsDataURL(f);
        }
      };
    }

 

    // DO NOT assign form.onsubmit here.
    // The global `add(event)` handler will submit and decide POST vs PUT.
  } catch (error) {
    console.error("Error loading employee:", error);
    alert("Could not load employee data.");
  }
}
