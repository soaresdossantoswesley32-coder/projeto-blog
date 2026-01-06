const URL_BASE = 'http://localhost:3000'

const api = {

    async BuscarPosts() {

        try {
            const posts  = await axios.get(`${URL_BASE}/posts`)
            return posts.data
        } catch (error) {
            alert('error ao buscas posts')
        }
    },

    async CadastraPosts(posts) {

        try {
            const resposta = await axios.post(`${URL_BASE}/posts`, posts)
        } catch (error) {
            alert('error ao cadastrar posts')
        }

    },

    async BuscarPostsPorID(id) {

        try {
            const pensamentos = await axios.get(`${URL_BASE}/posts/${id}`)
            return pensamentos.data
        } catch (error) {
            alert('error ao a buscar posts')
        }
    },

    async EditarPosts(posts) {

        try {
            const resposta = await axios.put(`${URL_BASE}/posts/${posts.id}`, posts)
        } catch (error) {
            alert('error ao editar posts')
        }

    },

    async ExcluirPosts(id) {

        try {
            const resposta = await axios.delete(`${URL_BASE}/posts/${id}`)
        } catch (error) {
            alert('error ao excluir posts')
        }

    }
}

export default api