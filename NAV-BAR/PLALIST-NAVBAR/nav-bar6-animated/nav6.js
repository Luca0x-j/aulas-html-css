const navBar =  document.querySelector(".nav-bar")
      allLi = document.querySelectorAll("li");

allLi.forEach((li, index) => {
    li.addEventListener("click", e => {
        e.preventDefault(); //Preventing From Submitting
        navBar.querySelector(".active").classList.remove("active");
        li.classList.add("active");

        const indicador = document.querySelector(".indicator");
        indicador.style.transform = `translateX(calc(${index * 90}px))`
    })
});
      
        