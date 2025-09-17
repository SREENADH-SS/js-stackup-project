function add(event) {
  event.preventDefault();
  let isValid = true;

  function setError(id, message) {
    const el = document.getElementById(id);
    if (el) el.textContent = message;
    isValid = false;
  }

  // Clear old errors
  [
    "image-error",
    "salutation-error",
    "first-name-error",
    "last-name-error",
    "email-error",
    "number-error",
    "dob-error",
    "gender-error",
    "qualification-error",
    "address-error",
    "country-error",
    "state-error",
    "city-error",
    "pin-error",
    "username-error",
    "password-error",
  ].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.textContent = "";
  });

  // ----------------- VALIDATIONS -----------------
  const imageInput = document.getElementById("imageImg"); // <-- unified input id
  const file = imageInput && imageInput.files ? imageInput.files[0] : null;

  const employeeIdField = document.getElementById("employeeId");
  const existingId = employeeIdField ? employeeIdField.value.trim() : "";

  if (!file && !existingId) {
    setError("image-error", "Please select an image file.");
  } else if (file) {
    const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
    if (!allowedTypes.includes(file.type)) {
      setError("image-error", "Only JPEG and PNG files are allowed.");
    } else if (file.size > 2 * 1024 * 1024) {
      setError("image-error", "Image must be under 2 MB.");
    }
  }

  const salutation = document.getElementById("salutation").value;
  if (!salutation) setError("salutation-error", "Select a salutation.");

  const firstName = document.getElementById("first-name").value.trim();
  if (!/^[A-Za-z]+$/.test(firstName)) {
    setError("first-name-error", "Enter a valid first name (letters only).");
  }

  const lastName = document.getElementById("last-name").value.trim();
  if (!/^[A-Za-z]+$/.test(lastName)) {
    setError("last-name-error", "Enter a valid last name (letters only).");
  }

  const email = document.getElementById("email").value.trim();
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    setError("email-error", "Enter a valid email address.");
  }

  const number = document.getElementById("number").value.trim();
  if (!/^\d{10}$/.test(number)) {
    setError("number-error", "Enter a 10-digit mobile number.");
  }

  const dob = document.getElementById("dob").value; // yyyy-mm-dd from input
  if (!dob) {
    setError("dob-error", "Please select your date of birth.");
  } else {
    const today = new Date();
    const birthdate = new Date(dob);
    let age = today.getFullYear() - birthdate.getFullYear();
    const m = today.getMonth() - birthdate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthdate.getDate())) age--;
    if (age < 18) setError("dob-error", "Age is less than 18");
  }

  const genderRadio = document.querySelector('input[name="gender"]:checked');
  if (!genderRadio) setError("gender-error", "Please select gender.");

  const qualification = document.getElementById("qualification").value.trim();
  if (!qualification) setError("qualification-error", "Enter qualification.");

  const address = document.getElementById("address").value.trim();
  if (!address) setError("address-error", "Please enter address.");

  const country = document.getElementById("country").value;
  if (!country) setError("country-error", "Select a country.");

  const state = document.getElementById("state").value;
  if (!state) setError("state-error", "Select a state.");

  const city = document.getElementById("city").value.trim();
  if (!city) setError("city-error", "Enter city.");

  const pin = document.getElementById("pin").value.trim();
  if (!/^\d{6}$/.test(pin)) {
    setError("pin-error", "Enter a valid 6-digit Pin/Zip code.");
  }

  const username = document.getElementById("username").value.trim();
  if (!username) setError("username-error", "Please enter Username.");

  const password = document.getElementById("password").value.trim();
  if (!password) {
    setError("password-error", "Please enter password.");
  } else if (password.length < 6) {
    setError("password-error", "Password must be at least 6 characters.");
  } else if (!/(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[\W_])/.test(password)) {
    setError(
      "password-error",
      "Must include uppercase, lowercase, number, and symbol."
    );
  }

  // ----------------- SUBMIT IF VALID -----------------
  if (isValid) {
    // Convert to "DD-MM-YYYY" if your backend expects that format
    const [yyyy, mm, dd] = dob.split("-");
    const dobFormatted = `${dd}-${mm}-${yyyy}`;

    const employeeData = {
      salutation,
      firstName,
      lastName,
      email,
      phone: number,
      dob: dobFormatted,
      gender: genderRadio.value,
      qualifications: qualification,
      address,
      country,
      state,
      city,
      pin,
      username,
      password,
    };

    // If your backend requires id in body for PUT, uncomment:
    // if (existingId) employeeData.id = existingId;

    const url = existingId
      ? `http://localhost:3000/employees/${existingId}`
      : "http://localhost:3000/employees";

    const method = existingId ? "PUT" : "POST";

    fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(employeeData),
    })
      .then((response) => {
        if (!response.ok) throw new Error("Failed to save employee");
        return response.json();
      })
      .then((data) => {
        const employeeId = existingId || data.id;

        if (file) {
          const formData = new FormData();
          formData.append("avatar", file);

          return fetch(`http://localhost:3000/employees/${employeeId}/avatar`, {
            method: "POST",
            body: formData,
          });
        }
        // ensure the next .then runs even if no file
window.location.href = window.location.origin + "/frendend/index.html";
        return Promise.resolve();
      })
      .then(() => {
        alert(
          existingId
            ? "Employee updated successfully!"
            : "Employee added successfully!"
        );

        // ✅ Always go to root

        document.getElementById("employeeForm").reset();

        if (employeeIdField) employeeIdField.value = "";
        closeButton && typeof closeButton === "function"
          ? closeButton()
          : (document.getElementById("popup-form").style.display = "none");
      })
      .catch((error) => {
        console.error("Error:", error);
        // alert("Something went wrong. Please try again.");
      });
  }
}
