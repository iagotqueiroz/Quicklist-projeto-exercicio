const alertBox = document.getElementById("alert-js")
const closeButton = document.querySelector("#close-button")

list.addEventListener("click", (e) =>{
    if (e.target.classList.contains("trash")) {

        const li = e.target.closest("li")

        li.remove()

        showAlert()

        ContentVerify()
    }
})

function showAlert(){
    alertBox.style.display = "flex"

    setTimeout(() => {
        alertBox.style.display = "none"
    }, 2000)
}

closeButton.addEventListener("click", (e) => {
    if (e.target.id === "close-button") {
        alertBox.style.display = "none"
    }
})