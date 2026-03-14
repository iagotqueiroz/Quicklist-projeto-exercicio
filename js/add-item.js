// Obtendo os elementos  do formulário
const form = document.getElementById("form") //Pega o formulário
const input = document.getElementById("item") // Pega o valor no input
const list = document.getElementById("list") // Pega ul

form.addEventListener("submit", (e) => {
    e.preventDefault()

    if (input.value.trim() === ""){
        alert("Digite um item no campo!")
        return
    } else {
        ContentVerify()
        addItem()
    }

})



function addItem(){
    const item = input.value

    const li = document.createElement("li") // pega a li

    li.classList.add("flex")

    li.innerHTML = `
        <div class="flex">
            <label class="flex">
                <input type="checkbox">
                <span class="checkmark">
                    <img class="opacity" src="assets/checkbox.svg" alt="">
                </span>
            </label>

            <p class="" id="product">${item}</p>
        </div>

        <img class="trash" src="assets/trash.svg" alt="Remover item">
    `
    
    list.appendChild(li)

    input.value = ""
}