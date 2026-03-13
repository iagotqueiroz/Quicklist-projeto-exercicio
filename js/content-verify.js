document.addEventListener("DOMContentLoaded", ()  =>{
    ContentVerify()
})

function ContentVerify() {

    const items = list.querySelectorAll("li:not(#without-product)")
    const mensagem = list.querySelector("#withoutProduct")

    if (items.length === 0 && !mensagem) {
        list.innerHTML = `
            <li id="withoutProduct">Nenhum produto adicionado!</li>
        `
    } else if (mensagem) {
        mensagem.remove()
    }
}