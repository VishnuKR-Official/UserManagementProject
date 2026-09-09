const signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", function (event) {

    const name = document.getElementById("name");
    const nameError = document.getElementById("nameError");

    // Clear previous error
    nameError.textContent = "";
    emailError.textContent = "";

    // =========================
    // NAME VALIDATION
    // =========================

    if (name.value.trim() === "") {

        nameError.textContent = "Name is required";
        isValid = false;

    } else if (name.value.trim().length < 2) {

        nameError.textContent = "Name must be at least 2 characters";
        isValid = false;
    }

    // =========================
    // EMAIL VALIDATION
    // =========================

    if (email.value.trim() === "") {

        emailError.textContent = "Email is required";
        isValid = false;

    } else if (!email.validity.valid) {

        emailError.textContent = "Enter a valid email address";
        isValid = false;
    }

    // =========================
    // PASSWORD VALIDATION
    // =========================
    const password = document.getElementById("password");
    const passwordError = document.getElementById("passwordError");

    passwordError.textContent = "";

    if (password.value === "") {

        passwordError.textContent = "Password is required";
        isValid = false;

    } else if (password.value.length < 8) {

        passwordError.textContent =
            "Password must be at least 8 characters";

        isValid = false;

    } else if (!/[A-Z]/.test(password.value)) {

        passwordError.textContent =
            "Password must contain at least one uppercase letter";

        isValid = false;

    } else if (!/[a-z]/.test(password.value)) {

        passwordError.textContent =
            "Password must contain at least one lowercase letter";

        isValid = false;

    } else if (!/[0-9]/.test(password.value)) {

        passwordError.textContent =
            "Password must contain at least one number";

        isValid = false;

    } else if (!/[!@#$%^&*]/.test(password.value)) {

        passwordError.textContent =
            "Password must contain at least one special character";

        isValid = false;
    }

    // Stop form submission

    if (!isValid) {
        event.preventDefault();
    }

});