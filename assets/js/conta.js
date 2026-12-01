const nomeConta = document.getElementById("conta-nome");
const emailConta = document.getElementById("conta-email");

const dadoNome = document.getElementById("dado-nome");
const dadoEmail = document.getElementById("dado-email");
const dadoTelefone = document.getElementById("dado-telefone");

const botaoSair = document.getElementById("botao-sair");
const botaoExcluir = document.getElementById("botao-excluir");

const listaPublicacoes = document.getElementById("minhas-publicacoes");
const publicacoesVazias = document.getElementById("publicacoes-vazias");
const totalPublicacoes = document.getElementById("total-publicacoes");

const botaoEditarDados = document.getElementById("botao-editar-dados");
const visualizarDados = document.getElementById("visualizar-dados");
const formEditarDados = document.getElementById("formEditarDados");
const cancelarEdicao = document.getElementById("cancelar-edicao");

const botaoAlterarSenha = document.getElementById("botao-alterar-senha");
const formAlterarSenha = document.getElementById("formAlterarSenha");
const cancelarSenha = document.getElementById("cancelar-senha");

const contaDadosAcoes = document.getElementById("conta-dados-acoes");

const modalExcluirConta = document.getElementById("modal-excluir-conta");
const formExcluirConta = document.getElementById("formExcluirConta");
const cancelarExclusao = document.getElementById("cancelar-exclusao");

// identifica o status que será exibido no card
function recuperarStatus(publicacao) {
    if (publicacao.status === "Encontrado" ||
        publicacao.status === "Adotado") {
        return publicacao.status;
    }

    return publicacao.tipo;
}

function formatarDataPublicacao(data) {
    if (!data) {
        return "Data não informada";
    }

    return new Date(data).toLocaleDateString("pt-BR");
}

// cria um botão de gerenciamento da publicação
function criarBotaoPublicacao(texto, icone, classe = "") {
    const botao = document.createElement("button");

    botao.type = "button";
    botao.className = `conta-publicacao-botao ${classe}`.trim();

    const elementoIcone = document.createElement("ion-icon");
    elementoIcone.setAttribute("name", icone);

    botao.append(elementoIcone, document.createTextNode(texto));
    return botao;
}

function criarCardPublicacao(publicacao) {
    const card = document.createElement("article");
    card.className = "conta-publicacao";

    const conteudo = document.createElement("div");
    conteudo.className = "conta-publicacao-conteudo";

    const imagem = document.createElement("div");
    imagem.className = "conta-publicacao-imagem";

    if (publicacao.imagem) {
        const foto = document.createElement("img");

        foto.src = publicacao.imagem;
        foto.alt = "Foto de " + publicacao.nome;

        imagem.appendChild(foto);
    } else {
        const icone = document.createElement("ion-icon");
        icone.setAttribute("name", "paw-outline");

        imagem.appendChild(icone);
    }

    const info = document.createElement("div");
    info.className = "conta-publicacao-info";

    const status = recuperarStatus(publicacao);
    const encerrado = status === "Encontrado" || status === "Adotado";

    const etiqueta = document.createElement("span");
    etiqueta.className = "conta-publicacao-status";
    etiqueta.textContent = status;

    if (status === "Perdido") {
        etiqueta.classList.add("perdido");
    }

    if (encerrado) {
        etiqueta.classList.add("encerrado");
    }

    const nome = document.createElement("h3");
    nome.textContent = publicacao.nome || "Sem nome";

    const detalhes = document.createElement("p");
    detalhes.textContent = `${publicacao.especie} · ${publicacao.local}`;

    const data = document.createElement("small");
    data.textContent = "Publicado em " + formatarDataPublicacao(publicacao.dataPublicacao);

    info.append(etiqueta, nome, detalhes, data);
    conteudo.append(imagem, info);

    const acoes = document.createElement("div");
    acoes.className = "conta-publicacao-acoes";

    // exibe o botão de conclusão apenas nas publicações ativas
    if (!encerrado) {
        const textoBotao = publicacao.tipo === "Perdido"
            ? "Marcar como encontrado"
            : "Marcar como adotado";

        const botaoConcluir = criarBotaoPublicacao(
            textoBotao,
            "checkmark-circle-outline",
            "conta-publicacao-concluir"
        );

        botaoConcluir.addEventListener("click", () => {
            concluirPublicacao(publicacao.id);
        });

        acoes.appendChild(botaoConcluir);
    }

    const botaoEditar = criarBotaoPublicacao(
        "Editar",
        "create-outline"
    );

    // impede a edição de publicações encerradas
    if (encerrado) {
        botaoEditar.disabled = true;
        botaoEditar.title = "Publicações encerradas não podem ser editadas";
    } else {
        botaoEditar.addEventListener("click", () => {
            window.location.href = `publicar.html?id=${encodeURIComponent(publicacao.id)}`;
        });
    }

    const botaoExcluirPublicacao = criarBotaoPublicacao(
        "Excluir",
        "trash-outline",
        "conta-publicacao-excluir"
    );

    botaoExcluirPublicacao.addEventListener("click", () => {
        excluirPublicacao(publicacao.id);
    });

    acoes.append(botaoEditar, botaoExcluirPublicacao);
    card.append(conteudo, acoes);

    return card;
}

// mostra somente as publicações do usuário conectado
function exibirPublicacoes() {
    const sessao = JSON.parse(localStorage.getItem("usuarioLogado"));

    if (!sessao) {
        return;
    }

    const publicacoes = lerPublicacoes();

    const minhasPublicacoes = publicacoes.filter(
        publicacao => publicacao.responsavelEmail === sessao.email
    );

    // organiza as publicações da mais recente para a mais antiga
    minhasPublicacoes.sort((a, b) => {
        return new Date(b.dataPublicacao) - new Date(a.dataPublicacao);
    });

    listaPublicacoes.innerHTML = "";

    minhasPublicacoes.forEach(publicacao => {
        listaPublicacoes.appendChild(criarCardPublicacao(publicacao));
    });

    totalPublicacoes.textContent = minhasPublicacoes.length;
    publicacoesVazias.hidden = minhasPublicacoes.length !== 0;
}

// altera o status de uma publicação
function concluirPublicacao(id) {
    const sessao = JSON.parse(localStorage.getItem("usuarioLogado"));

    if (!sessao) {
        return;
    }

    const publicacoes = lerPublicacoes();

    const publicacao = publicacoes.find(
        animal => animal.id === id && animal.responsavelEmail === sessao.email
    );

    if (!publicacao) {
        return;
    }

    if (publicacao.status !== "Ativo") {
        return;
    }

    // o status de conclusão depende do tipo original da publicação
    const novoStatus = publicacao.tipo === "Perdido" ? "Encontrado" : "Adotado";

    const confirmar = confirm(
        `Deseja realmente marcar este animal como ${novoStatus.toLowerCase()}?`
    );

    if (!confirmar) {
        return;
    }

    publicacao.status = novoStatus;
    publicacao.dataConclusao = new Date().toISOString();

    salvarPublicacoes(publicacoes);
    exibirPublicacoes();

    alert("Status da publicação atualizado com sucesso!");
}

// exclui uma publicação do usuário conectado
function excluirPublicacao(id) {
    const sessao = JSON.parse(localStorage.getItem("usuarioLogado"));

    if (!sessao) {
        return;
    }

    const publicacoes = lerPublicacoes();

    const publicacao = publicacoes.find(
        animal => animal.id === id && animal.responsavelEmail === sessao.email
    );

    if (!publicacao) {
        return;
    }

    const confirmar = confirm(
        `Deseja realmente excluir a publicação de ${publicacao.nome}? Essa ação não poderá ser desfeita.`
    );

    if (!confirmar) {
        return;
    }

    const publicacoesAtualizadas = publicacoes.filter(
        animal => !(animal.id === id && animal.responsavelEmail === sessao.email)
    );

    salvarPublicacoes(publicacoesAtualizadas);
    exibirPublicacoes();

    alert("Publicação excluída com sucesso!");
}

// abre o formulário com os dados atuais do usuário
function abrirEdicaoDados() {
    const usuario = recuperarUsuario();

    if (!usuario) {
        window.location.href = "login.html";
        return;
    }

    fecharAlteracaoSenha();

    document.getElementById("inEditarNome").value = usuario.nome;
    document.getElementById("inEditarEmail").value = usuario.email;

    let telefone = (usuario.telefone || "").replace(/\D/g, "");

    // adiciona o código do Brasil caso não exista
    if (telefone.length === 10 || telefone.length === 11) {
        telefone = "55" + telefone;
    }

    document.getElementById("inEditarTelefone").value = formatarTelefone(telefone || "55");

    visualizarDados.hidden = true;
    contaDadosAcoes.hidden = true;
    formEditarDados.hidden = false;

    botaoEditarDados.setAttribute("aria-expanded", "true");
    document.getElementById("inEditarNome").focus();
}

// fecha o formulário sem salvar as alterações
function fecharEdicaoDados() {
    formEditarDados.reset();
    formEditarDados.hidden = true;
    visualizarDados.hidden = false;
    contaDadosAcoes.hidden = false;

    botaoEditarDados.setAttribute("aria-expanded", "false");
}

function salvarDadosUsuario(event) {
    event.preventDefault();

    const usuario = recuperarUsuario();

    if (!usuario) {
        window.location.href = "login.html";
        return;
    }

    const nome = document.getElementById("inEditarNome").value.trim();
    const email = document.getElementById("inEditarEmail").value.trim().toLowerCase();
    const telefone = document.getElementById("inEditarTelefone").value.trim();

    if (!nome) {
        alert("Informe seu nome.");
        document.getElementById("inEditarNome").focus();
        return;
    }

    if (!telefoneValido(telefone)) {
        alert("Informe um telefone brasileiro válido com DDI e DDD.");
        document.getElementById("inEditarTelefone").focus();
        return;
    }

    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    // verifica se o novo e-mail pertence a outra conta
    const emailExistente = usuarios.some(
        pessoa => pessoa.email === email && pessoa.email !== usuario.email
    );

    if (emailExistente) {
        alert("Este e-mail já está cadastrado em outra conta!");
        document.getElementById("inEditarEmail").focus();
        return;
    }

    const emailAnterior = usuario.email;

    // atualiza os dados do usuário cadastrado
    const usuariosAtualizados = usuarios.map(pessoa => {
        if (pessoa.email === emailAnterior) {
            return {
                ...pessoa,
                nome: nome,
                email: email,
                telefone: formatarTelefone(telefone)
            };
        }

        return pessoa;
    });

    // mantém as publicações vinculadas à conta caso o e-mail seja alterado
    if (emailAnterior !== email) {
        const publicacoes = lerPublicacoes();

        // atualiza o vínculo com a conta sem alterar o contato informado no anúncio
        publicacoes.forEach(publicacao => {
            if (publicacao.responsavelEmail === emailAnterior) {
                publicacao.responsavelEmail = email;
            }
        });

        salvarPublicacoes(publicacoes);
    }

    localStorage.setItem("usuarios", JSON.stringify(usuariosAtualizados));

    // atualiza os dados da sessão
    const sessao = {
        nome: nome,
        email: email
    };

    localStorage.setItem("usuarioLogado", JSON.stringify(sessao));

    alert("Dados atualizados com sucesso!");
    window.location.reload();
}

function abrirAlteracaoSenha() {
    fecharEdicaoDados();

    formAlterarSenha.reset();
    formAlterarSenha.hidden = false;

    botaoAlterarSenha.setAttribute("aria-expanded", "true");

    document.getElementById("inSenhaAtual").focus();
}

function fecharAlteracaoSenha() {
    formAlterarSenha.reset();
    formAlterarSenha.hidden = true;

    botaoAlterarSenha.setAttribute("aria-expanded", "false");
}

function salvarNovaSenha(event) {
    event.preventDefault();

    const usuario = recuperarUsuario();

    if (!usuario) {
        window.location.href = "login.html";
        return;
    }

    const senhaAtual = document.getElementById("inSenhaAtual").value;
    const novaSenha = document.getElementById("inNovaSenha").value;
    const confirmarSenha = document.getElementById("inConfirmarNovaSenha").value;

    if (senhaAtual !== usuario.senha) {
        alert("Senha atual incorreta!");
        document.getElementById("inSenhaAtual").focus();
        return;
    }

    if (novaSenha.length < 6 || !novaSenha.trim()) {
        alert("A nova senha deve possuir pelo menos 6 caracteres.");
        return;
    }

    if (novaSenha === senhaAtual) {
        alert("A nova senha deve ser diferente da senha atual.");
        return;
    }

    if (novaSenha !== confirmarSenha) {
        alert("As novas senhas não são iguais!");
        return;
    }

    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    // substitui a senha antiga pela nova senha
    const usuariosAtualizados = usuarios.map(pessoa => {
        if (pessoa.email === usuario.email) {
            return {
                ...pessoa,
                senha: novaSenha
            };
        }

        return pessoa;
    });

    localStorage.setItem("usuarios", JSON.stringify(usuariosAtualizados));

    fecharAlteracaoSenha();
    alert("Senha alterada com sucesso!");
    botaoAlterarSenha.focus();
}

// verifica se existe um usuário conectado
document.addEventListener("DOMContentLoaded", () => {
    const usuario = recuperarUsuario();

    // se o usuário não for encontrado, encerra a sessão
    if (!usuario) {
        localStorage.removeItem("usuarioLogado");
        window.location.href = "login.html";
        return;
    }

    // aqui é só pra exibir as info do usuário
    nomeConta.textContent = usuario.nome;
    emailConta.textContent = usuario.email;
    dadoNome.textContent = usuario.nome;
    dadoEmail.textContent = usuario.email;

    let telefone = (usuario.telefone || "").replace(/\D/g, "");

    // adiciona o código do Brasil caso não exista
    if (telefone.length === 10 || telefone.length === 11) {
        telefone = "55" + telefone;
    }

    dadoTelefone.textContent = telefone
        ? formatarTelefone(telefone)
        : "Não informado";

    exibirPublicacoes();

    // aplica a formatação de telefone durante a edição
    aplicarMascaraTelefone(document.getElementById("inEditarTelefone"));

    // identifica as ações de edição dos dados pessoais
    botaoEditarDados.addEventListener("click", abrirEdicaoDados);

    cancelarEdicao.addEventListener("click", () => {
        fecharEdicaoDados();
        botaoEditarDados.focus();
    });

    formEditarDados.addEventListener("submit", salvarDadosUsuario);

    // identifica as ações de alteração da senha
    botaoAlterarSenha.addEventListener("click", () => {
        if (formAlterarSenha.hidden) {
            abrirAlteracaoSenha();
        } else {
            fecharAlteracaoSenha();
        }
    });

    cancelarSenha.addEventListener("click", () => {
        fecharAlteracaoSenha();
        botaoAlterarSenha.focus();
    });

    formAlterarSenha.addEventListener("submit", salvarNovaSenha);
});

if (botaoSair) {
    botaoSair.addEventListener("click", () => {
        const confirmar = confirm("Deseja realmente sair da sua conta?");

        if (!confirmar) {
            return;
        }

        localStorage.removeItem("usuarioLogado");
        alert("Você saiu da sua conta!");
        window.location.href = "index.html";
    });
}

if (botaoExcluir) {
    botaoExcluir.addEventListener("click", () => {
        formExcluirConta.reset();
        modalExcluirConta.showModal();
        document.getElementById("inSenhaExcluir").focus();
    });
}

cancelarExclusao.addEventListener("click", () => {
    modalExcluirConta.close();
});

// limpa o formulário sempre que a janela for fechada
modalExcluirConta.addEventListener("close", () => {
    formExcluirConta.reset();
    botaoExcluir.focus();
});

formExcluirConta.addEventListener("submit", event => {
    event.preventDefault();

    // pega a sessão atual
    const sessao = JSON.parse(localStorage.getItem("usuarioLogado"));
    const usuario = recuperarUsuario();

    if (!sessao || !usuario) {
        localStorage.removeItem("usuarioLogado");
        window.location.href = "login.html";
        return;
    }

    const campoSenha = document.getElementById("inSenhaExcluir");

    // verifica se a senha atual está correta
    if (campoSenha.value !== usuario.senha) {
        alert("Senha atual incorreta!");
        campoSenha.value = "";
        campoSenha.focus();
        return;
    }

    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    // remove o usuário correspondente ao e-mail da sessão
    const usuariosAtualizados = usuarios.filter(
        usuario => usuario.email !== sessao.email
    );

    // remove todas as publicações pertencentes ao usuário
    const publicacoes = lerPublicacoes();

    const publicacoesAtualizadas = publicacoes.filter(
        publicacao => publicacao.responsavelEmail !== sessao.email
    );

    salvarPublicacoes(publicacoesAtualizadas);

    // salva a lista sem o usuário excluído
    localStorage.setItem("usuarios", JSON.stringify(usuariosAtualizados));

    localStorage.removeItem("usuarioLogado");

    modalExcluirConta.close();

    alert("Sua conta foi excluída com sucesso!");
    window.location.href = "index.html";
});