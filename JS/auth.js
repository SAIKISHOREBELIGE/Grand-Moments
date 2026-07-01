document.addEventListener("DOMContentLoaded", () => {

    const userSection = document.getElementById("userSection");

    if (!userSection) return;

    const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));

    if (loggedUser) {

        userSection.innerHTML = `
            <div class="user-menu">

                <button id="userBtn" class="btn">
                    👤 ${loggedUser.fullName} ▼
                </button>

                <div class="profile-dropdown" id="prodropdown">

                    <a href="#">My Profile</a>

                    <a href="#">Settings</a>

                    <a href="#" id="logoutBtn">Logout</a>

                </div>

            </div>
        `;

        const userBtn = document.getElementById("userBtn");
        const profileDropdown = document.getElementById("prodropdown");

        userBtn.addEventListener("click", function () {

            profileDropdown.classList.toggle("show");

        });

        document.getElementById("logoutBtn").addEventListener("click", function (e) {

            e.preventDefault();

            localStorage.removeItem("loggedInUser");

            alert("Logged out successfully!");

            window.location.href = "index.html";

        });

    }

});