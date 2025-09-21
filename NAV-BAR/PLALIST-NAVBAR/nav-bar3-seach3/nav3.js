const nav = document.querySelector(".nav-bar"),
    search = document.querySelector("#searchIcon");

search.addEventListener("click", () => {
    nav.classList.toggle("open-search");
    if(nav.classList.contains("open-search")) {
       return search.classList.replace("bx-search", "bx-x");
    } else {
        search.classList.replace("bx-x", "bx-search");
    }
});