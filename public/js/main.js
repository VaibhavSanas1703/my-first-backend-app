const profileDetails = document.querySelector("#profile-section")
const profileShow = document.querySelector(".profile-details")
const navbar = document.querySelector("#navbar .navlinks")
const menu = document.querySelector("#menu ion-icon")

menu.addEventListener("click", () => {
     if(!navbar.classList.contains("active-navbar")){
          navbar.classList.add("active-navbar")
          menu.setAttribute("name", "close-outline")
     }
     else{
          navbar.classList.remove("active-navbar");
          menu.setAttribute("name", "menu-outline");
     }
})

profileDetails.addEventListener("click", () => {
    profileShow.classList.add("active-profile");
    setTimeout(() => {
        profileShow.classList.remove("active-profile");
    }, 4000);
});
