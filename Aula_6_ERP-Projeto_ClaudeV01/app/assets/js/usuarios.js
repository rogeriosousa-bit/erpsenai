/////////////////////////////////////////////////
// CONTROLE DE TELAS (SPA)
/////////////////////////////////////////////////

function trocarTela(tela) {

    document.getElementById("tela-cadastro").style.display = "none";
    document.getElementById("tela-usuarios").style.display = "none";

    document.getElementById("tela-" + tela).style.display = "block";

    if (tela === "usuarios") {
        renderizarUsuarios();
    }
}

/////////////////////////////////////////////////
// VARIÁVEL DE CONTROLE DE EDIÇÃO
/////////////////////////////////////////////////

let usuarioEditando = null;

/////////////////////////////////////////////////
// EVENTO DO BOTÃO SALVAR
/////////////////////////////////////////////////

document.addEventListener("DOMContentLoaded", () => {

    document
        .getElementById("btnSalvarUsuario")
        .addEventListener("click", salvarUsuario);

});

/////////////////////////////////////////////////
// SALVAR USUÁRIO
/////////////////////////////////////////////////

function salvarUsuario() {

    const email = document.getElementById("emailUsuario").value.trim();
    const senha = document.getElementById("senhaUsuario").value.trim();

    const mensagem = document.getElementById("mensagem");

    mensagem.innerText = "";

    //////////////////////////////////////////////////
    // VALIDAÇÃO
    //////////////////////////////////////////////////

    if (email === "" || senha === "") {

        mensagem.innerText = "Preencha todos os campos!";
        mensagem.style.color = "red";
        return;

    }

    //////////////////////////////////////////////////
    // RECUPERA USUÁRIOS
    //////////////////////////////////////////////////

    let usuarios =
        JSON.parse(localStorage.getItem("usuarios")) || [];

    //////////////////////////////////////////////////
    // MODO EDIÇÃO
    //////////////////////////////////////////////////

    if (usuarioEditando !== null) {

        let usuario = usuarios.find(
            u => u.id === usuarioEditando
        );

        if (usuario) {

            usuario.email = email;
            usuario.senha = senha;

        }

        localStorage.setItem(
            "usuarios",
            JSON.stringify(usuarios)
        );

        mensagem.innerText = "Usuário atualizado!";
        mensagem.style.color = "green";

        usuarioEditando = null;

        document.getElementById("btnSalvarUsuario")
            .innerText = "Salvar Usuário";

    }

    //////////////////////////////////////////////////
    // NOVO CADASTRO
    //////////////////////////////////////////////////

    else {

        let emailExiste = usuarios.find(
            u => u.email === email
        );

        if (emailExiste) {

            mensagem.innerText = "E-mail já cadastrado!";
            mensagem.style.color = "red";
            return;

        }

        const novoUsuario = {

            id: Date.now(),

            email: email,

            senha: senha

        };

        usuarios.push(novoUsuario);

        localStorage.setItem(
            "usuarios",
            JSON.stringify(usuarios)
        );

        mensagem.innerText = "Usuário cadastrado com sucesso!";
        mensagem.style.color = "green";

    }

    //////////////////////////////////////////////////
    // LIMPAR CAMPOS
    //////////////////////////////////////////////////

    document.getElementById("emailUsuario").value = "";
    document.getElementById("senhaUsuario").value = "";

}

/////////////////////////////////////////////////
// LISTAR USUÁRIOS
/////////////////////////////////////////////////

function renderizarUsuarios() {

    const tbody =
        document.getElementById("corpoTabelaUsuarios");

    tbody.innerHTML = "";

    let usuarios =
        JSON.parse(localStorage.getItem("usuarios")) || [];

    if (usuarios.length === 0) {

        tbody.innerHTML = `
            <tr>
                <td colspan="3">
                    Nenhum usuário cadastrado.
                </td>
            </tr>
        `;

        return;
    }

    usuarios.forEach(usuario => {

        tbody.innerHTML += `

            <tr>

                <td>${usuario.id}</td>

                <td>${usuario.email}</td>

                <td>

                    <button
                        onclick="editarUsuario(${usuario.id})">

                        ✏️ Editar

                    </button>

                    <button
                        onclick="excluirUsuario(${usuario.id})">

                        🗑️ Excluir

                    </button>

                </td>

            </tr>

        `;

    });

}

/////////////////////////////////////////////////
// EXCLUIR USUÁRIO
/////////////////////////////////////////////////

function excluirUsuario(id) {

    let confirmar = confirm(
        "Deseja realmente excluir este usuário?"
    );

    if (!confirmar) return;

    let usuarios =
        JSON.parse(localStorage.getItem("usuarios")) || [];

    usuarios = usuarios.filter(
        usuario => usuario.id !== id
    );

    localStorage.setItem(
        "usuarios",
        JSON.stringify(usuarios)
    );

    renderizarUsuarios();

}

/////////////////////////////////////////////////
// EDITAR USUÁRIO
/////////////////////////////////////////////////

function editarUsuario(id) {

    let usuarios =
        JSON.parse(localStorage.getItem("usuarios")) || [];

    let usuario =
        usuarios.find(u => u.id === id);

    if (!usuario) return;

    document.getElementById("emailUsuario").value =
        usuario.email;

    document.getElementById("senhaUsuario").value =
        usuario.senha;

    usuarioEditando = id;

    document.getElementById("btnSalvarUsuario")
        .innerText = "Atualizar Usuário";

    trocarTela("cadastro");

}