import { iniciarDashboard } from "./main.js"
import { progressoSalario } from "./main.js"

const abaLogin = document.querySelector(".login")
const abaCadastro = document.querySelector(".cadastro")
const termosConcorda = document.querySelector(".continuar-concorda-termos")
const btnAbaCriarConta = document.querySelector("#criar-conta")
const btnAbaLogin = document.querySelector("#faca-login")
const botaoSenhaVisivelCriar = document.querySelector("#senha-cadastro-ver")
const botaoSenhaInvisivelCriar = document.querySelector("#senha-cadastro-invisivel")
const inputSenhaCriar = document.querySelector("#input-senha-cadastro")
const botaoConfirmarSenhaVisivelCriar = document.querySelector("#confirmar-senha-cadastro-ver")
const botaoConfirmarSenhaInvisivelCriar = document.querySelector("#confirmar-senha-cadastro-invisivel")
const inputConfirmarSenhaCriar = document.querySelector("#input-confirmar-senha-cadastro")
const botaoSenhaVisivelLogin = document.querySelector("#ver-senha-login")
const botaoSenhaInvisiveLogin = document.querySelector("#invisivel-senha-login")
const inputSenhaLogin = document.querySelector("#input-senha")
const emailCadastro = document.querySelector("#input-email-cadastro")
const emailLogin = document.querySelector("#input-email")
const checkboxSenha = document.querySelector("#checkbox-lembrar")
const checkboxTermos = document.querySelector('#checkbox-aceitar-termos')
const botaoCriarConta = document.querySelector(".btn-criar-conta")
const botaoLogin = document.querySelector(".btn-entrar")
const avisoCriarConta  = document.querySelector("#aviso-criar-conta")
const nomeUsuario = document.querySelector("#input-nome-cadastro")
const cabecalhoPagina = document.querySelector('header')
const corpoPagina = document.querySelector("main")
const rodapePagina = document.querySelector("footer")
const avisoLogin = document.querySelector("#aviso-login")
let usuario
const listaGastos = document.querySelector("#lista-gastos")

btnAbaCriarConta.addEventListener("click",()=>{
    abaLogin.classList.remove('d-block')
    abaLogin.classList.add('d-none')
    termosConcorda.classList.remove('d-block')
    termosConcorda.classList.add('d-none')
    abaCadastro.classList.remove('d-none')
    abaCadastro.classList.add('d-block')
    document.querySelector("#input-email").value = ''
    document.querySelector("#input-senha").value = ''
    document.querySelector("#checkbox-lembrar").checked = false
})

btnAbaLogin.addEventListener("click",()=>{
    abaLogin.classList.remove('d-none')
    abaLogin.classList.add('d-block')
    termosConcorda.classList.remove('d-none')
    termosConcorda.classList.add('d-block')
    abaCadastro.classList.remove('d-block')
    abaCadastro.classList.add('d-none')
    document.querySelector("#input-confirmar-senha-cadastro").value = ''
    document.querySelector("#input-senha-cadastro").value = ''
    document.querySelector("#input-nome-cadastro").value = ''
    document.querySelector("#input-email-cadastro").value = ''
    document.querySelector("#checkbox-aceitar-termos").checked = false
})

botaoSenhaVisivelCriar.addEventListener('click',()=>{
    inputSenhaCriar.type='text'
    botaoSenhaVisivelCriar.classList.add("d-none")
    botaoSenhaInvisivelCriar.classList.remove("d-none")
})

botaoSenhaInvisivelCriar.addEventListener('click',()=>{
    inputSenhaCriar.type='password'
    botaoSenhaVisivelCriar.classList.remove("d-none")
    botaoSenhaInvisivelCriar.classList.add("d-none")
})

botaoConfirmarSenhaVisivelCriar.addEventListener('click',()=>{
    inputConfirmarSenhaCriar.type='text'
    botaoConfirmarSenhaVisivelCriar.classList.add("d-none")
    botaoConfirmarSenhaInvisivelCriar.classList.remove("d-none")
})

botaoConfirmarSenhaInvisivelCriar.addEventListener('click',()=>{
    inputConfirmarSenhaCriar.type='password'
    botaoConfirmarSenhaVisivelCriar.classList.remove("d-none")
    botaoConfirmarSenhaInvisivelCriar.classList.add("d-none")
})

botaoSenhaVisivelLogin.addEventListener('click',()=>{
    inputSenhaLogin.type='text'
    botaoSenhaVisivelLogin.classList.add("d-none")
    botaoSenhaInvisiveLogin.classList.remove("d-none")
})

botaoSenhaInvisiveLogin.addEventListener('click',()=>{
    inputSenhaLogin.type='password'
    botaoSenhaVisivelLogin.classList.remove("d-none")
    botaoSenhaInvisiveLogin.classList.add("d-none")
})

function exibirPagina(nome, email){
    abaLogin.classList.remove('d-block')
    abaLogin.classList.add('d-none')
    termosConcorda.classList.remove('d-block')
    termosConcorda.classList.add('d-none')
    abaCadastro.classList.remove('d-block')
    abaCadastro.classList.add('d-none')
    rodapePagina.classList.remove('d-none')
    rodapePagina.classList.add('d-block')
    cabecalhoPagina.classList.remove('d-none')
    cabecalhoPagina.classList.add('d-block')
    corpoPagina.classList.remove('d-none')
    corpoPagina.classList.add('d-block')
    document.querySelector("#nome-usuario").textContent = nome
    usuario = email
    iniciarDashboard()
}

export const funcoesLogin ={
    criandoConta(){
        botaoCriarConta.addEventListener('click',async()=>{
           let email = emailCadastro.value
           let senha = inputSenhaCriar.value
           let confirmarSenha = inputConfirmarSenhaCriar.value
           let checkbox = checkboxTermos.checked
           let nome = nomeUsuario.value
           if(email===''|| senha===''||  confirmarSenha===''||nome===''){
               avisoCriarConta.textContent = 'Preencha todos os itens'
           }else if(checkbox == false){
               avisoCriarConta.textContent='Aceite os termos antes de criar a conta'
           }
           else if(confirmarSenha!==senha){
               avisoCriarConta.textContent='Senhas não coincidem' 
           }else{
               const response = await fetch('http://127.0.0.1:5001/users', {
                   method: 'POST',
                   headers: { 'Content-Type': 'application/json' },
                   body: JSON.stringify({email,senha,nome})
               })
               let data = await response.json()
               let mensagemErro = data.error
               if(mensagemErro===''){
                    exibirPagina(nome, email)
                    criouConta()
                    document.querySelector("#input-confirmar-senha-cadastro").value = ''
                    document.querySelector("#input-senha-cadastro").value = ''
                    document.querySelector("#input-nome-cadastro").value = ''
                    document.querySelector("#input-email-cadastro").value = ''
                    document.querySelector("#checkbox-aceitar-termos").checked = false
                }
                else{
                   avisoCriarConta.textContent=mensagemErro
                }
           }
       })
    },
    login(){
        botaoLogin.addEventListener('click',async()=>{
            let email = emailLogin.value
            let senha = inputSenhaLogin.value
            if(email===''|| senha===''){
                avisoLogin.textContent = 'Preencha todos os itens'
                return
            }
            const response = await fetch('http://127.0.0.1:5001/procurarUsuario', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({email,senha,})
            })
            let data = await response.json()
            let mensagemErro = data.error
            let nome = data.nome
            if(mensagemErro===''){
                exibirPagina(nome, email)
                buscandoDados()
                document.querySelector("#input-email").value = ''
                document.querySelector("#input-senha").value = ''
                document.querySelector("#checkbox-lembrar").checked = false
            }else{
                avisoLogin.textContent=mensagemErro
            }
        })
    },
    obterEmail(){
        return usuario
    }
}
funcoesLogin.login()
funcoesLogin.criandoConta()

export async function buscandoDados (){
    let emailDoUsuario = usuario
    const itensUsuario = await fetch('http://127.0.0.1:5002/buscandoItem', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({emailDoUsuario})
    })
    let data = await itensUsuario.json()
    let nomeItens = Array.isArray(data.nomes) ? data.nomes : [] 
    let valorItens = Array.isArray(data.valor) ? data.valor : []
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
    const salarioUsuario = await fetch('http://127.0.0.1:5002/buscandoSalario', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({emailDoUsuario})
    })
    data = await salarioUsuario.json()
    document.querySelector("#salario").textContent = `R$${data.salario}`
    document.querySelector("#total-gasto").textContent = `R$${valorTotal.toFixed(2)}`
    let valorRestante = data.salario - valorTotal
    if(valorRestante<0){
        document.querySelector("#total-restante").textContent = `R$${valorRestante.toFixed(2)}`
        document.querySelector("#aviso-gasto-acima").classList.remove('d-none')
        document.querySelector("#aviso-gasto-acima").classList.add('d-block')
        document.querySelector("#total-restante").classList.remove("total-restante-positivo")
        document.querySelector("#total-restante").classList.add("total-restante-negativo")
    }else{
        document.querySelector("#total-restante").textContent = `R$${valorRestante.toFixed(2)}`
        document.querySelector("#aviso-gasto-acima").classList.remove('d-block')
        document.querySelector("#aviso-gasto-acima").classList.add('d-none')
        document.querySelector("#total-restante").classList.remove("total-restante-negativo")
        document.querySelector("#total-restante").classList.add("total-restante-positivo")
    }
    progressoSalario(valorTotal, data.salario)
    return valorTotal
}

function criouConta(){
    listaGastos.innerHTML = ``
    document.querySelector("#salario").textContent = 'R$0.00'
    document.querySelector("#total-gasto").textContent = 'R$0.00'
    progressoSalario(0, 0)
    document.querySelector("#total-restante").textContent = 'R$0.00'
    document.querySelector("#aviso-gasto-acima").classList.remove('d-block')
    document.querySelector("#aviso-gasto-acima").classList.add('d-none')
    document.querySelector("#total-restante").classList.remove("total-restante-negativo")
    document.querySelector("#total-restante").classList.add("total-restante-positivo")
}