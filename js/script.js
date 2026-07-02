// ===========================================
// Get Elements
// ===========================================

const form = document.getElementById("registrationForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");

const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

const welcomeMessage = document.getElementById("welcomeMessage");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");

const passwordStrength = document.getElementById("passwordStrength");
const strengthBar = document.getElementById("strengthBar");
const confirmPasswordError = document.getElementById("confirmPasswordError");

const togglePassword = document.getElementById("togglePassword");
const toggleConfirm = document.getElementById("toggleConfirm");

const successPage = document.getElementById("successPage");

const successText = document.getElementById("successText");

const registerAgain = document.getElementById("registerAgain");

// Hide success page initially
successPage.style.display = "none";

// ===========================================
// Live Welcome Message
// ===========================================

nameInput.addEventListener("input", () => {

    const name = nameInput.value.trim();

    if (name !== "") {

        welcomeMessage.innerHTML =
            `👋 Welcome, <strong>${name}</strong>`;

    } else {

        welcomeMessage.innerHTML = "";

    }

});

// ===========================================
// Password Strength Checker
// ===========================================

passwordInput.addEventListener("input", () => {

    const password = passwordInput.value;

    if(password.length===0){

        passwordStrength.innerHTML="";

        strengthBar.style.width="0%";

        return;

    }

    if(password.length<6){

        passwordStrength.innerHTML="🔴 Weak Password";

        passwordStrength.style.color="#ef4444";

        strengthBar.style.width="30%";

        strengthBar.style.background="#ef4444";

    }

    else if(password.length<10){

        passwordStrength.innerHTML="🟡 Medium Password";

        passwordStrength.style.color="#facc15";

        strengthBar.style.width="65%";

        strengthBar.style.background="#facc15";

    }

    else{

        passwordStrength.innerHTML="🟢 Strong Password";

        passwordStrength.style.color="#22c55e";

        strengthBar.style.width="100%";

        strengthBar.style.background="#22c55e";

    }

});

// ===========================================
// Confirm Password
// ===========================================

confirmPasswordInput.addEventListener("input", () => {

    if (confirmPasswordInput.value === "") {

        confirmPasswordError.innerHTML = "";

        return;

    }

    if (confirmPasswordInput.value !== passwordInput.value) {

        confirmPasswordError.innerHTML =
            "❌ Passwords do not match.";

    }

    else {

        confirmPasswordError.innerHTML =
            "✅ Passwords match.";

        confirmPasswordError.style.color = "#22c55e";

    }

});

// ===========================================
// Show / Hide Password
// ===========================================

togglePassword.addEventListener("click", () => {

    const icon =
    togglePassword.querySelector(".material-symbols-outlined");

    if(passwordInput.type==="password"){

        passwordInput.type="text";

        icon.textContent="visibility_off";

    }
    else{

        passwordInput.type="password";

        icon.textContent="visibility";

    }

});

toggleConfirm.addEventListener("click", () => {

    const icon =
    toggleConfirm.querySelector(".material-symbols-outlined");

    if(confirmPasswordInput.type==="password"){

        confirmPasswordInput.type="text";

        icon.textContent="visibility_off";

    }
    else{

        confirmPasswordInput.type="password";

        icon.textContent="visibility";

    }

});
// ===========================================
// Form Validation
// ===========================================

form.addEventListener("submit", (e) => {

    e.preventDefault();

    let valid = true;

    // Reset

    nameError.innerHTML = "";
    emailError.innerHTML = "";
    phoneError.innerHTML = "";

    passwordStrength.innerHTML = "";
    passwordStrength.style.color = "";

    confirmPasswordError.innerHTML = "";
    confirmPasswordError.style.color = "";

    // Name

    if (nameInput.value.trim().length < 3) {

        nameError.innerHTML =
            "Enter at least 3 characters.";

        valid = false;
    }

    // Email

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(emailInput.value.trim())) {

        emailError.innerHTML =
            "Enter a valid email.";

        valid = false;

    }

    // Phone

    const phonePattern =
        /^[0-9]{10}$/;

    if (!phonePattern.test(phoneInput.value.trim())) {

        phoneError.innerHTML =
            "Enter a valid 10-digit mobile number.";

        valid = false;

    }

    // Password

    if (passwordInput.value.length < 6) {

        passwordStrength.style.color = "#ef4444";

        passwordStrength.innerHTML =
            "Password must contain at least 6 characters.";

        valid = false;

    }

    // Confirm Password

    if (passwordInput.value !== confirmPasswordInput.value) {

        confirmPasswordError.style.color = "#ef4444";

        confirmPasswordError.innerHTML =
            "Passwords do not match.";

        valid = false;

    }

    // Success

if(valid){

    form.classList.add("fade-out");

    setTimeout(()=>{

        form.style.display="none";

        welcomeMessage.style.display="none";

        successPage.style.display="flex";

        successPage.classList.add("fade-in");

        successText.innerHTML=
        `Welcome <strong>${nameInput.value}</strong>! 🎉<br><br>Your registration has been completed successfully.`;

    },500);
}

});

// ===========================================
// Register Again
// ===========================================

registerAgain.addEventListener("click", () => {

    // Hide success page
    successPage.classList.remove("fade-in");
    successPage.style.display = "none";

    // Reset form
    form.reset();

    // Show form again
    form.style.display = "block";

    form.classList.remove("fade-out");
    form.classList.add("fade-in");

    // Reset welcome message
    welcomeMessage.style.display = "block";
    welcomeMessage.innerHTML = "";

    // Reset password strength
    passwordStrength.innerHTML = "";
    passwordStrength.style.color = "";

    strengthBar.style.width = "0%";
    strengthBar.style.background = "#ef4444";

    // Reset confirm password message
    confirmPasswordError.innerHTML = "";
    confirmPasswordError.style.color = "";

    // Reset password visibility
    togglePassword.querySelector(".material-symbols-outlined").textContent =
    "visibility";
    toggleConfirm.querySelector(".material-symbols-outlined").textContent =
    "visibility";

    passwordInput.type = "password";
    confirmPasswordInput.type = "password";

    // Focus on first input
    nameInput.focus();

});