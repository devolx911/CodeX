const openBtn = document.getElementById("hide-desktop");
const closeBtn = document.getElementById("close");
const navBar = document.querySelector("nav ul");

openBtn.addEventListener("click", function(){
    navBar.classList.add("open")
})
closeBtn.addEventListener("click", function(){
    navBar.classList.remove("open")
})