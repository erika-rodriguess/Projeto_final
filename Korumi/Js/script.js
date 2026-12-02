
// MODO ESCURO

const btModEsc = document.getElementById("modEscuro");

if (btModEsc) {

    btModEsc.addEventListener("click", () => {

        document.body.classList.toggle("modEscAtivado");

    });

}


// LOGIN

const formLogin = document.getElementById("formLogin");

if (formLogin) {

    formLogin.addEventListener("submit", (evento) => {

        evento.preventDefault();

        alert("Login demonstrativo!");

        formLogin.reset();

    });

}


// ADMIN - LOCAL STORAGE

const formAdmin = document.getElementById("formAdmin");

if (formAdmin) {

    const campoNome = document.getElementById("nomeAdmin");
    const campoEmail = document.getElementById("emailAdmin");

    const lista = document.getElementById("lista");
    const pesquisa = document.getElementById("pesquisa");

    const btLimpar = document.getElementById("limpar");
    const btExcluirTodos = document.getElementById("excluirTodos");


    // Nome da chave utilizada no Local Storage

    const chave = "korumiUsuarios";


    // Buscar usuários salvos

    let usuarios = JSON.parse(localStorage.getItem(chave)) || [];


    // Salvar usuários no Local Storage

    function salvarUsuarios() {

        localStorage.setItem(chave, JSON.stringify(usuarios));

    }


    // Mostrar usuários na lista

    function mostrarUsuarios(filtro = "") {

        lista.innerHTML = "";

        usuarios.forEach((usuario, indice) => {

            const nome = usuario.nome.toLowerCase();
            const email = usuario.email.toLowerCase();

            if (
                nome.includes(filtro.toLowerCase()) ||
                email.includes(filtro.toLowerCase())
            ) {

                const item = document.createElement("li");

                item.textContent =
                    usuario.data + " | " +
                    usuario.nome + " | " +
                    usuario.email + " ";

                const botaoExcluir = document.createElement("button");

                botaoExcluir.textContent = "Excluir";

                botaoExcluir.addEventListener("click", () => {

                    excluirUsuario(indice);

                });

                item.appendChild(botaoExcluir);

                lista.appendChild(item);

            }

        });

    }


    // Cadastrar usuário

    formAdmin.addEventListener("submit", (evento) => {

        evento.preventDefault();

        const nome = campoNome.value.trim();
        const email = campoEmail.value.trim();

        if (nome === "" || email === "") {

            alert("Preencha todos os campos!");

            return;

        }

        const usuario = {

            nome: nome,
            email: email,
            data: new Date().toLocaleDateString("pt-BR")

        };

        usuarios.push(usuario);

        salvarUsuarios();

        mostrarUsuarios(pesquisa.value);

        formAdmin.reset();

    });


    // Limpar campos

    btLimpar.addEventListener("click", () => {

        formAdmin.reset();

    });


    // Excluir um usuário

    function excluirUsuario(indice) {

        usuarios.splice(indice, 1);

        salvarUsuarios();

        mostrarUsuarios(pesquisa.value);

    }


    // Excluir todos os usuários

    btExcluirTodos.addEventListener("click", () => {

        if (confirm("Deseja excluir todos os usuários?")) {

            usuarios = [];

            salvarUsuarios();

            mostrarUsuarios();

        }

    });


    // Pesquisar usuários

    pesquisa.addEventListener("input", () => {

        mostrarUsuarios(pesquisa.value);

    });


    // Mostrar usuários ao abrir a página

    mostrarUsuarios();

}
