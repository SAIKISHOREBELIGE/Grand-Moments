const menuBtn=document.getElementById("menuBtn");
const navLinks=document.getElementById("navLinks");

menuBtn.onclick=()=>{

    navLinks.classList.toggle("show");

}

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

if (searchBtn) {
    searchBtn.addEventListener("click", searchService);
}

if (searchInput) {
    searchInput.addEventListener("keypress", function (e) {
        if (e.key === "Enter") {
            searchService();
        }
    });
}

function searchService() {

    const keyword = searchInput.value.trim().toLowerCase();

    const card = document.querySelector(
        '.service-card[data-service="' + keyword + '"]'
    );

    if (card) {

        card.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        card.style.boxShadow = "0 0 25px #D4AF37";

        setTimeout(() => {
            card.style.boxShadow = "";
        }, 2000);

    } else {

        showPopup("Service not found!", "#dc2626");

    }

}

const cards=document.querySelectorAll(".service-card");

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{threshold:.2});

cards.forEach(card=>observer.observe(card));

