const signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", function (event) {

    // Every submission starts fresh
    let isValid = true;

    // GET ELEMENTS
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const passwordError = document.getElementById("passwordError");
    const confirmPasswordError =
        document.getElementById("confirmPasswordError");


    // CLEAR PREVIOUS ERRORS
    nameError.textContent = "";
    emailError.textContent = "";
    passwordError.textContent = "";
    confirmPasswordError.textContent = "";


    // NAME
    if (name.value.trim() === "") {

        nameError.textContent = "Name is required";
        isValid = false;

    } else if (name.value.trim().length < 2) {

        nameError.textContent =
            "Name must be at least 2 characters";

        isValid = false;
    }


    // EMAIL
    if (email.value.trim() === "") {

        emailError.textContent = "Email is required";
        isValid = false;

    } else if (!email.validity.valid) {

        emailError.textContent =
            "Enter a valid email address";

        isValid = false;
    }


    // PASSWORD
    if (password.value === "") {

        passwordError.textContent =
            "Password is required";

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


    // CONFIRM PASSWORD
    if (confirmPassword.value === "") {

        confirmPasswordError.textContent =
            "Please confirm your password";

        isValid = false;

    } else if (confirmPassword.value !== password.value) {

        confirmPasswordError.textContent =
            "Passwords do not match";

        isValid = false;
    }


    // STOP FORM IF INVALID
    if (!isValid) {
        event.preventDefault();
    }
});