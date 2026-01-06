import api from "./api.js";

const ui = {

  async PreencherFormulario(id) {
    const idposts = document.getElementById("postId");
    const titulo = document.getElementById("titulo");
    const autor = document.getElementById("autor");
    const conteudo = document.getElementById("conteudo");
    const categoria = document.getElementById("categoria");
    

    const post = await api.BuscarPostsPorID(id)

    idposts.value = post.id
    titulo.value = post.titulo
    autor.value = post.autor
    conteudo.value = post.conteudo
    categoria.value = post.categoria
   
  },

  async ReendelizarPots() {
    
    try {
      const posts = await api.BuscarPosts()
      posts.forEach(this.CriarPost)
    } catch (error) {
      alert("Erro ao carregar a página")
    }
  },

  CriarPost(post) {
    const lista = document.getElementById("postsList")

    const postDiv = document.createElement("div")
    postDiv.classList.add("post")
    postDiv.setAttribute("data-id", post.id)

    const tituloH3 = document.createElement("h3")
    tituloH3.textContent = post.titulo
    postDiv.appendChild(tituloH3)

    const metaDiv = document.createElement("div")
    metaDiv.classList.add("meta")
    metaDiv.innerHTML = `
      <span>Autor: ${post.autor}</span> |
      <span>Categoria: ${post.categoria}</span>
    `
    postDiv.appendChild(metaDiv)

    const conteudoP = document.createElement("p")
    conteudoP.textContent = post.conteudo
    postDiv.appendChild(conteudoP)

    const actionsDiv = document.createElement("div")
    actionsDiv.classList.add("post-actions")

    const botaoEditar = document.createElement("button")
    botaoEditar.textContent = "Editar"
    botaoEditar.classList.add("editBtn")
    botaoEditar.addEventListener("click", () => {
      ui.PreencherFormulario(post.id)
    })

    const botaoExcluir = document.createElement("button")
    botaoExcluir.textContent = "Excluir"
    botaoExcluir.classList.add("deleteBtn")

    botaoExcluir.addEventListener("click", async () => {
      await api.ExcluirPosts(post.id)
      this.ReendelizarPots()
    })

    actionsDiv.append(botaoEditar, botaoExcluir)
    postDiv.appendChild(actionsDiv)
    lista.appendChild(postDiv)
  }
}

export default ui