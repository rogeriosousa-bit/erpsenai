/////////////////////////////
// FUNÇÃO DE CADASTRO
/////////////////////////////
function cadastrar() {

    let email = document.getElementById("cadEmail").value;
    let senha = document.getElementById("cadSenha").value;

    const mensagem = document.getElementById("mensagem");
    mensagem.innerText = "";

    // Verifica campos vazios
    if (email === "" || senha === "") {
        mensagem.innerText = "Preencha todos os campos do cadastro!";
        mensagem.style.color = "red";
        return;
    }

    // Recupera lista de usuários
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    // Verifica se email já existe
    let usuarioExistente = usuarios.find(
        usuario => usuario.email === email
    );

    if (usuarioExistente) {
        mensagem.innerText = "E-mail já cadastrado!";
        mensagem.style.color = "red";
        return;
    }

    // Cria novo usuário
    let novoUsuario = {
        email: email,
        senha: senha
    };

    // Adiciona ao array
    usuarios.push(novoUsuario);

    // Salva array atualizado
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    mensagem.innerText = "Cadastro realizado com sucesso!";
    mensagem.style.color = "green";

    // Limpa campos
    document.getElementById("cadEmail").value = "";
    document.getElementById("cadSenha").value = "";

} // fim da função cadastrar


/////////////////////////////
// FUNÇÃO DE LOGIN
/////////////////////////////
function fazerLogin() {

    let emailDigitado = document.getElementById("loginEmail").value;
    let senhaDigitada = document.getElementById("loginSenha").value;

    const mensagem = document.getElementById("mensagem");
    mensagem.innerText = "";

    // Verifica campos vazios
    if (emailDigitado === "" || senhaDigitada === "") {
        mensagem.innerText = "Preencha todos os campos do login!";
        mensagem.style.color = "red";
        return;
    }

    // Recupera usuários
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    // Procura usuário
    let usuarioEncontrado = usuarios.find(
        usuario =>
            usuario.email === emailDigitado &&
            usuario.senha === senhaDigitada
    );

    // Verifica login
    if (usuarioEncontrado) {

        mensagem.innerText = "Login realizado com sucesso!";
        mensagem.style.color = "green";

        // Guarda status de login
        localStorage.setItem("logado", "true");

        // Guarda usuário logado
        localStorage.setItem(
            "usuarioLogado",
            JSON.stringify(usuarioEncontrado)
        );

        // Redireciona
        setTimeout(() => {
            window.location.href = "/app/app.html";
        }, 1000);

    } else {

        mensagem.innerText = "Email ou senha incorretos!";
        mensagem.style.color = "red";

    }

} // fim da função fazerLogin


/////////////////////////////
// LOGOUT
/////////////////////////////
function logout() {

    localStorage.removeItem("logado");
    localStorage.removeItem("usuarioLogado");

    window.location.href = "/index.html";

}


/////////////////////////////
// LISTAR USUÁRIOS (OPCIONAL)
/////////////////////////////
function listarUsuarios() {

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    console.table(usuarios);

}