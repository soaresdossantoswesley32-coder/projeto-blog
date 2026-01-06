import ui from "./ui.js";
import api from "./api.js";

const Formulario = document.getElementById('postForm')
const btnCancelar = document.getElementById('btnCancelar')

ui.ReendelizarPots()

Formulario.addEventListener('submit', async (evento) => {
    evento.preventDefault()

    const id = document.getElementById('postId').value
    const titulo = document.getElementById('titulo').value
    const autor = document.getElementById('autor').value
    const conteudo = document.getElementById('conteudo').value
    const categoria = document.getElementById('categoria').value


    if(id){
        await api.EditarPosts({id, titulo, autor, conteudo, categoria})
    }else{
        await  api.CadastraPosts({titulo, autor, conteudo, categoria})
    }


    await ui.ReendelizarPots()
})

btnCancelar.addEventListener('click', () => {
    const id = document.getElementById('postId')
    const titulo = document.getElementById('titulo')
    const autor = document.getElementById('autor')
    const conteudo = document.getElementById('conteudo')
    const categoria = document.getElementById('categoria')

    id.value = ""
    titulo.value = ""
    autor.value = ""
    conteudo.value = ""
    categoria.value = ""
})
