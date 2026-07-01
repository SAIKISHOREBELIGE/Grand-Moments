function showPopup(message,color){

    const popup=document.createElement("div");

    popup.className="popup";

    popup.innerText=message;

    popup.style.background=color;

    document.body.appendChild(popup);

    setTimeout(()=>{

        popup.classList.add("show-popup");

    },100);

    setTimeout(()=>{

        popup.classList.remove("show-popup");

        setTimeout(()=>{

            popup.remove();

        },400);

    },2500);

}