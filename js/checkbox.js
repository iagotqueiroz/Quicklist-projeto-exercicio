document.addEventListener("change", (event) => {

    if (event.target.matches('input[type="checkbox"]')) {
        const checkbox = event.target
        const itemList = checkbox.closest("li")
        const texto = itemList.querySelector("#product")

        if (texto.classList.contains("line-text")) {
            texto.classList.remove("line-text")
        } else {
            texto.classList.add("line-text")
        }
    }

});