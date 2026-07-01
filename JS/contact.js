const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const fullName = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const eventType = document.getElementById("eventType").value.trim();
        const message = document.getElementById("message").value.trim();

        if (
            fullName === "" ||
            email === "" ||
            phone === "" ||
            eventType === "" ||
            message === ""
        ) {
            showPopup("Please fill all fields.", "#dc2626");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            showPopup("Please enter a valid email address.", "#dc2626");
            return;
        }

        const phonePattern = /^[6-9]\d{9}$/;

        if (!phonePattern.test(phone)) {
            showPopup("Please enter a valid 10-digit phone number.", "#dc2626");
            return;
        }

        showPopup(
            "Your message has been sent successfully! We will respond soon.",
            "#16a34a"
        );

        contactForm.reset();

    });

}