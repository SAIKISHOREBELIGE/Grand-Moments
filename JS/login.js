const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const email = document
        .getElementById("loginEmail")
        .value
        .trim();

    const password = document
        .getElementById("loginPassword")
        .value;

    if (email === "" || password === "") {

        alert("Please enter email and password.");

        return;

    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(user =>

        user.email === email &&
        user.password === password

    );

    if (!user) {

        showPopup("Invalid email or password.", "#dc2626");

        return;

    }

  
    localStorage.setItem(

        "loggedInUser",

        JSON.stringify(user)

    );

   showPopup("Welcome " + user.fullName + "!", "#16a34a");

    setTimeout(() => {

        window.location.href = "index.html";

    }, 1500);

});



//no bacnkend use i just gave for demo purpose//

const forgotPassword = document.getElementById("forgotPassword");

forgotPassword.addEventListener("click", function (e) {

    e.preventDefault();

        showPopup( "Password reset link has been sent to your registered email address.", "#2563eb");   

        

});