// identifica os formulários existentes na página
const formCadastro = document.getElementById("formCadastro");
const formLogin = document.getElementById("formLogin");

if (formCadastro) {
    const campoTelefone = document.getElementById("inTelefone");

    // aplica a formatação de telefone durante a digitação
    aplicarMascaraTelefone(campoTelefone);

    formCadastro.addEventListener("submit", function(event) {
        event.preventDefault();

        const nome = document.getElementById("inNome").value.trim();
        const email = document.getElementById("inEmail").value.trim().toLowerCase();
        const senha = document.getElementById("inSenha").value;
        const confirmarSenha = document.getElementById("inConfirmarSenha").value;
        const telefone = campoTelefone.value.trim();

        if (senha !== confirmarSenha) {
            alert("As senhas não são iguais!");
            return;
        }

        // verifica se o telefone é válido
        if (!telefoneValido(telefone)) {
            alert("Informe um telefone brasileiro válido com DDI e DDD.");

            campoTelefone.focus();
            return;
        }

        // pega os usuários cadastrados
        const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

        // verifica se o e-mail já está cadastrado
        const usuarioExistente = usuarios.find(usuario => usuario.email === email);

        if (usuarioExistente) {
            alert("Este e-mail já está cadastrado!");
            return;
        }

        const usuario = {
            nome: nome,
            email: email,
            senha: senha,
            telefone: formatarTelefone(telefone)
        };

        // adiciona o novo usuário à lista e adiciona no localStorage
        usuarios.push(usuario);
        localStorage.setItem("usuarios", JSON.stringify(usuarios));

        alert("Cadastro realizado com sucesso!");
        window.location.href = "login.html";
    });
}

if (formLogin) {
    formLogin.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("inEmail").value.trim().toLowerCase();
        const senha = document.getElementById("inSenha").value;
        const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
        const usuario = usuarios.find(usuario => usuario.email === email);

        if (!usuario) {
            alert("E-mail não encontrado!");
            return;
        }

        if (senha !== usuario.senha) {
            alert("Senha incorreta!");
            return;
        }

        // mantém apenas os dados necessários para identificar a conta conectada
        const sessao = {
            nome: usuario.nome,
            email: usuario.email
        };

        localStorage.setItem("usuarioLogado", JSON.stringify(sessao));
        alert("Login realizado com sucesso! Bem-vindo, " + usuario.nome + "!");
        window.location.href = "index.html";
    });
}