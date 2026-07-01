const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;


    if (
        fullName === "" ||
        email === "" ||
        phone === "" ||
        password === "" ||
        confirmPassword === ""
    ) {
        showPopup("Please fill all fields.", "#dc2626");
        return;
    }


    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        showPopup("Please enter a valid email.", "#dc2626");
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        showPopup("Phone number must contain 10 digits.", "#dc2626");
        return;
    }

    if (password.length < 8) {
        showPopup("Password must be at least 8 characters.", "#dc2626");
        return;
    }

    if (password !== confirmPassword) {
        showPopup("Passwords do not match.", "#dc2626");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const userExists = users.find(user => user.email === email);

    if (userExists) {
        showPopup("Email already registered.", "#dc2626");
        return;
    }

   
    users.push({
        fullName,
        email,
        phone,
        password
    });

    localStorage.setItem("users", JSON.stringify(users));

    showPopup("Registration successful! Redirecting to login...", "#16a34a");

    registerForm.reset();

    setTimeout(() => {

        window.location.href = "login.html";

    }, 1500);

});