const form = document.getElementById('formCliente')
const msg = document.getElementById("msg")

form.addEventListener("submit", function (event) {
    event.preventDefault()
})

document.getElementById("cep").addEventListener("focusout", async () => {
    try {
        let cep = document.getElementById("cep").value.trim()
        if (cep.length !== 8) {
            msg.textContent = "CEP deve ter 8 dígitos"
            return
        }
        const url = `https://viacep.com.br/ws/${cep}/json/`
        const resp = await fetch(url)
        const obj = await resp.json()
        if (obj.erro) {
            msg.textContent = "CEP não encontrado"
            return
        }
        msg.textContent = ""
        document.getElementById("log").disabled = false
        document.getElementById("log").value = obj.logradouro || ""
        document.getElementById("num").disabled = false
        document.getElementById("comp").disabled = false
        document.getElementById("bairro").disabled = false
        document.getElementById("bairro").value = obj.bairro || ""
        document.getElementById("cidade").disabled = false
        document.getElementById("cidade").value = obj.localidade || ""
        document.getElementById("uf").disabled = false
        document.getElementById("uf").value = obj.uf || ""
    } catch {
        msg.textContent = "Erro ao carregar dados do CEP"
    }
})