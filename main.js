import {buscandoDados, funcoesLogin} from "./login_cadastro.js"

const pagina = document.querySelector("body")
const botaoSair = document.querySelector("#btn-sair")
const abaLogin = document.querySelector(".login")
const abaCadastro = document.querySelector(".cadastro")
const termosConcorda = document.querySelector(".continuar-concorda-termos")
const cabecalhoPagina = document.querySelector('header')
const corpoPagina = document.querySelector("main")
const rodapePagina = document.querySelector("footer")
const botaoDefinirSalario = document.querySelector("#definir-salario")
const salarioUsuario = document.querySelector('#salario')
const inputSalario = document.querySelector("#input-salario")
const confirmarSalario = document.querySelector("#botao-salvar-salario")
const botaoCancelarSalario = document.querySelector("#botao-cancelar")
const salarioRestante = document.querySelector("#total-restante")
let emailDoUsuario
let salarioTotal
let salarioUsado
const sessaoProgressoSalario = document.querySelector(".sessao_porcentagem_salario")
const barraProgresso = document.querySelector("#barra_progresso_salario")
const listaGastos = document.querySelector("#lista-gastos")
const botaoAdicionarGasto = document.querySelector("#botao-adicionar-gasto")


export const iniciarDashboard = () => {
    emailDoUsuario = funcoesLogin.obterEmail() 
}

botaoSair.addEventListener("click",()=>{
    abaLogin.classList.remove('d-none')
    abaLogin.classList.add('d-block')
    termosConcorda.classList.remove('d-none')
    termosConcorda.classList.add('d-block')
    abaCadastro.classList.remove('d-block')
    abaCadastro.classList.add('d-none')
    rodapePagina.classList.remove('d-block')
    rodapePagina.classList.add('d-none')
    cabecalhoPagina.classList.remove('d-block')
    cabecalhoPagina.classList.add('d-none')
    corpoPagina.classList.remove('d-block')
    corpoPagina.classList.add('d-none')
})

botaoDefinirSalario.addEventListener('click',()=>{
    salarioUsuario.classList.remove('d-block')
    salarioUsuario.classList.add('d-none')
    inputSalario.classList.remove("d-none")
    inputSalario.classList.add("d-block")
    botaoDefinirSalario.classList.remove('d-block')
    botaoDefinirSalario.classList.add('d-none')
    confirmarSalario.classList.remove('d-none')
    confirmarSalario.classList.add('d-flex')
    botaoCancelarSalario.classList.remove('d-none')
    botaoCancelarSalario.classList.add('d-flex')
})

botaoCancelarSalario.addEventListener('click',()=>{
    salarioUsuario.classList.add('d-block')
    salarioUsuario.classList.remove('d-none')
    inputSalario.classList.add("d-none")
    inputSalario.classList.remove("d-block")
    botaoDefinirSalario.classList.add('d-block')
    botaoDefinirSalario.classList.remove('d-none')
    confirmarSalario.classList.add('d-none')
    confirmarSalario.classList.remove('d-flex')
    botaoCancelarSalario.classList.add('d-none')
    botaoCancelarSalario.classList.remove('d-flex')
    document.querySelector("#input-salario").value = ''
})

confirmarSalario.addEventListener('click',async()=>{
    salarioTotal = Number(inputSalario.value)
    if(salarioTotal<=0){
        return
    }else{
        const response = await fetch('http://127.0.0.1:5002/editandoSalario', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({emailDoUsuario,salarioTotal})
        })
        const resultado = await response.json()
        let valorUsado = buscandoDados()
        salarioUsuario.textContent = `R$${salarioTotal}`
        salarioRestante.textContent = `R$${salarioTotal - valorUsado}`
        salarioUsuario.classList.add('d-block')
        salarioUsuario.classList.remove('d-none')
        inputSalario.classList.add("d-none")
        inputSalario.classList.remove("d-block")
        botaoDefinirSalario.classList.add('d-block')
        botaoDefinirSalario.classList.remove('d-none')
        confirmarSalario.classList.add('d-none')
        confirmarSalario.classList.remove('d-flex')
        botaoCancelarSalario.classList.add('d-none')
        botaoCancelarSalario.classList.remove('d-flex')
        document.querySelector("#input-salario").value = ''
        progressoSalario(valorUsado, salarioTotal)
    }
})

export function progressoSalario(valorUsado, salarioTotal){
    sessaoProgressoSalario.classList.remove("d-none")
    sessaoProgressoSalario.classList.add("d-flex", "flex-column") 
    ajustandoPorcentagemSalario(valorUsado, salarioTotal)
}

function ajustandoPorcentagemSalario(valorUsado, salarioTotal){
    if(valorUsado==0){
        barraProgresso.style.width = `0%`
        document.querySelector("#porcentagem_uso_salario").textContent = '0.00%'
    }else{
        let porcentagemUsada = (valorUsado/salarioTotal)*100
        if(porcentagemUsada>100){
            document.querySelector("#porcentagem_uso_salario").textContent = `100%`
            barraProgresso.style.width = `100%`
        }
        else{
            document.querySelector("#porcentagem_uso_salario").textContent = `${porcentagemUsada.toFixed(2)}%`
            barraProgresso.style.width = `${porcentagemUsada}%`
        }
    }
}

botaoAdicionarGasto.addEventListener("click",async ()=>{
    const itemGasto = document.querySelector("#input_categoria").value
    const valorGastoItem  = document.querySelector("#input_valor").value
    if(itemGasto==='' || valorGastoItem === ''){
        return
    }else{
        const response = await fetch('http://127.0.0.1:5002/itens', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({emailDoUsuario,itemGasto,valorGastoItem})
        })
        let data = await response.json()
        if(data.error === ''){
            const response = await fetch('http://127.0.0.1:5002/buscandoItem', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({emailDoUsuario})
            })
            let data = await response.json()
            let nomeItens = data.nomes
            let valorItens = data.valor
            let valorTotal = 0
            for(let i = 0;i<valorItens.length;i++){
                valorTotal+= Number(valorItens[i])
            }
            valorTotal = Number(valorTotal)
            listaGastos.innerHTML = ``
            nomeItens.forEach((nome,index) => { 
                listaGastos.innerHTML+=`<li class="item-lista-gastos">
                        <p>${nome}</p>
                        <div>
                            <p>R$${valorItens[index]}</p>
                            <i class="fa-solid fa-trash" style="color: #ff2156;" data-id='${nome}'></i>
                        </div>
                    </li>`
            })
            document.querySelector("#input_valor").value = ''
            document.querySelector("#input_categoria").value = ''
            let salarioTexto = document.querySelector("#salario").textContent
            let salarioNumerico = Number(salarioTexto.replace("R$", "").trim()) || 0 
            document.querySelector("#total-gasto").textContent = `R$${valorTotal.toFixed(2)}`
            if(Number(salarioNumerico) - Number(valorTotal)<0){
                document.querySelector("#total-restante").textContent = `R$${(Number(valorTotal) - Number(salarioNumerico)).toFixed(2)}`
                document.querySelector("#aviso-gasto-acima").classList.remove('d-none')
                document.querySelector("#aviso-gasto-acima").classList.add('d-block')
                document.querySelector("#total-restante").classList.remove("total-restante-positivo")
                document.querySelector("#total-restante").classList.add("total-restante-negativo")
            }else{
                document.querySelector("#total-restante").textContent = `R$${(Number(salarioNumerico) - Number(valorTotal)).toFixed(2)}`
                document.querySelector("#aviso-gasto-acima").classList.remove('d-block')
                document.querySelector("#aviso-gasto-acima").classList.add('d-none')
                document.querySelector("#total-restante").classList.remove("total-restante-negativo")
                document.querySelector("#total-restante").classList.add("total-restante-positivo")
            }
            progressoSalario(valorTotal, salarioNumerico)
        }
    }
})

pagina.addEventListener("click",async(e)=>{
    if(e.target.classList.contains('fa-trash')){
        try{
            const item = e.target.dataset.id
            const response = await fetch('http://127.0.0.1:5002/excluir',{
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify({emailDoUsuario, item})
            })
            const data = await response.json()
            let nomeItens = data.nomes
            let valorItens = data.valor
            let valorTotal = 0
            for(let i = 0;i<valorItens.length;i++){
                valorTotal+= Number(valorItens[i])
            }
            valorTotal = Number(valorTotal)
            listaGastos.innerHTML = ``
            nomeItens.forEach((nome,index) => {
                listaGastos.innerHTML+=`<li class="item-lista-gastos">
                        <p>${nome}</p>
                        <div>
                            <p>R$${valorItens[index]}</p>
                            <i class="fa-solid fa-trash" style="color: #ff2156;" data-id='${nome}'></i>
                        </div>
                    </li>`
            })
            document.querySelector("#input_valor").value = ''
            document.querySelector("#input_categoria").value = ''
            let salarioTexto = document.querySelector("#salario").textContent
            let salarioNumerico = Number(salarioTexto.replace("R$", "").trim()) || 0
            document.querySelector("#total-gasto").textContent = `R$${valorTotal.toFixed(2)}`
            if(Number(salarioNumerico) - Number(valorTotal)<0){
                document.querySelector("#total-restante").textContent = `R$${(Number(valorTotal) - Number(salarioNumerico)).toFixed(2)}`
                document.querySelector("#aviso-gasto-acima").classList.remove('d-none')
                document.querySelector("#aviso-gasto-acima").classList.add('d-block')
                document.querySelector("#total-restante").classList.remove("total-restante-positivo")
                document.querySelector("#total-restante").classList.add("total-restante-negativo")
            }else{
                document.querySelector("#total-restante").textContent = `R$${(Number(salarioNumerico) - Number(valorTotal)).toFixed(2)}`
                document.querySelector("#aviso-gasto-acima").classList.remove('d-block')
                document.querySelector("#aviso-gasto-acima").classList.add('d-none')
                document.querySelector("#total-restante").classList.remove("total-restante-negativo")
                document.querySelector("#total-restante").classList.add("total-restante-positivo")
            }
            progressoSalario(valorTotal, salarioNumerico)
        }catch{
            return
        }
    }
})