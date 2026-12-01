const formPublicar = document.getElementById("formPublicar");

// o URLSearchParams é usado para recuperar os parâmetros da url, como o id da publicação e o modo de edição
const parametros = new URLSearchParams(window.location.search);
const idPublicacao = parametros.get("id");
const modoEdicao = parametros.has("id");

const tiposPublicacao = document.querySelectorAll('input[name="tipo"]');
const tituloOcorrido = document.getElementById("titulo-ocorrido");

const campoData = document.getElementById("campo-data");
const campoHorario = document.getElementById("campo-horario");
const campoColeira = document.getElementById("campo-coleira");

const inData = document.getElementById("inData");
const inDescricao = document.getElementById("inDescricao");

const inEspecie = document.getElementById("inEspecie");
const inRaca = document.getElementById("inRaca");
const inOutraRaca = document.getElementById("inOutraRaca");
const campoOutraRaca = document.getElementById("campo-outra-raca");

const inIdade = document.getElementById("inIdade");
const inUnidadeIdade = document.getElementById("inUnidadeIdade");
const inIdadeDesconhecida = document.getElementById("inIdadeDesconhecida");

const limitesIdade = {
    dias: 365,
    meses: 1200,
    anos: 100
};

const opcoesCor = document.querySelectorAll('input[name="cor"]');
const inCorOutra = document.getElementById("inCorOutra");
const inOutraCor = document.getElementById("inOutraCor");
const campoOutraCor = document.getElementById("campo-outra-cor");
const erroCor = document.getElementById("erro-cor");

const opcoesTemperamento = document.querySelectorAll('input[name="temperamento"]');
const inTemperamentoDesconhecido = document.getElementById("inTemperamentoDesconhecido");

const botaoRestaurarContato = document.getElementById("botao-restaurar-contato");

const racasPorEspecie = {
    Cachorro: [
        "Sem raça definida",
        "Beagle",
        "Border Collie",
        "Bulldog Francês",
        "Bulldog Inglês",
        "Chihuahua",
        "Chow Chow",
        "Dachshund",
        "Dálmata",
        "Golden Retriever",
        "Husky Siberiano",
        "Labrador",
        "Lhasa Apso",
        "Maltês",
        "Pastor Alemão",
        "Pinscher",
        "Pit Bull",
        "Poodle",
        "Pug",
        "Rottweiler",
        "Shih Tzu",
        "Spitz Alemão",
        "Yorkshire",
        "Não sei informar",
        "Outra"
    ],

    Gato: [
        "Sem raça definida",
        "Angorá",
        "Bengal",
        "British Shorthair",
        "Maine Coon",
        "Persa",
        "Ragdoll",
        "Siamês",
        "Sphynx",
        "Não sei informar",
        "Outra"
    ],

    Outro: [
        "Sem raça definida",
        "Não sei informar",
        "Outra"
    ]
};

// muda o formulário conforme o tipo da publicação
function atualizarFormulario() {
    const tipo = document.querySelector('input[name="tipo"]:checked').value;

    // restaura os campos que podem ser ocultados
    campoData.hidden = false;
    campoHorario.hidden = false;
    campoColeira.hidden = false;

    inData.required = true;
    inData.disabled = false;

    document.getElementById("inHorario").disabled = false;
    document.getElementById("inColeira").disabled = false;

    if (tipo === "Perdido") {
        tituloOcorrido.textContent = "Sobre o desaparecimento";

        inDescricao.placeholder = "Conte como aconteceu o desaparecimento do animal.";
    }

    if (tipo === "Para adoção") {
        tituloOcorrido.textContent = "Sobre a adoção";

        // oculta os campos que não são necessários para adoção
        campoData.hidden = true;
        campoHorario.hidden = true;
        campoColeira.hidden = true;

        inData.required = false;
        inData.disabled = true;

        document.getElementById("inHorario").disabled = true;
        document.getElementById("inColeira").disabled = true;

        inDescricao.placeholder = "Conte um pouco sobre o animal, sua história e as condições para adoção.";
    }
}

// muda as raças conforme a espécie selecionada
function atualizarRacas() {
    const especie = inEspecie.value;
    inRaca.innerHTML = "";

    const opcaoInicial = document.createElement("option");
    opcaoInicial.value = "";

    if (!especie) {
        opcaoInicial.textContent = "Selecione a espécie primeiro";

        inRaca.appendChild(opcaoInicial);
        inRaca.disabled = true;

        atualizarOutraRaca();
        return;
    }

    opcaoInicial.textContent = "Selecione a raça";

    inRaca.appendChild(opcaoInicial);
    inRaca.disabled = false;

    const racas = racasPorEspecie[especie] || [];

    racas.forEach(raca => {
        const opcao = document.createElement("option");

        opcao.value = raca;
        opcao.textContent = raca;

        inRaca.appendChild(opcao);
    });

    atualizarOutraRaca();
}

// mostra lugar pra digitar se selecionado "Outra" na raça
function atualizarOutraRaca() {
    const outraRaca = inRaca.value === "Outra";

    campoOutraRaca.hidden = !outraRaca;
    inOutraRaca.required = outraRaca;
    inOutraRaca.disabled = !outraRaca;

    if (!outraRaca) {
        inOutraRaca.value = "";
    }
}

function recuperarRaca() {
    if (inRaca.value === "Outra") {
        return padronizarTexto(inOutraRaca.value);
    }

    if (inRaca.value === "Não sei informar") {
        return "Não informado";
    }

    return inRaca.value;
}

// ajusta o limite de dígitos conforme a unidade de idade selecionada
function atualizarLimiteIdade() {
    const limite = limitesIdade[inUnidadeIdade.value];
    inIdade.maxLength = String(limite).length;
    limitarIdade();
}

// desabilita os campos de idade quando ela for desconhecida
function atualizarIdade() {
    const desconhecida = inIdadeDesconhecida.checked;

    inIdade.disabled = desconhecida;
    inUnidadeIdade.disabled = desconhecida;

    inIdade.required = !desconhecida;
    inUnidadeIdade.required = !desconhecida;

    if (desconhecida) {
        inIdade.value = "";
    } else {
        atualizarLimiteIdade();
    }
}

// limita a quantidade de dígitos e o valor da idade
function limitarIdade() {
    const limite = limitesIdade[inUnidadeIdade.value];
    let valor = inIdade.value.replace(/\D/g, "");
    valor = valor.slice(0, String(limite).length);

    if (Number(valor) > limite) {
        valor = String(limite);
    }

    if (valor && Number(valor) === 0) {
        valor = "";
    }

    inIdade.value = valor;
}

// formata a idade para exibição
function recuperarIdade() {
    if (inIdadeDesconhecida.checked) {
        return "Não informado";
    }

    const idade = Number(inIdade.value);
    const unidade = inUnidadeIdade.value;

    if (!idade) {
        return "Não informado";
    }

    const unidadesSingular = {
        dias: "dia",
        meses: "mês",
        anos: "ano"
    };

    if (idade === 1) {
        return `${idade} ${unidadesSingular[unidade]}`;
    }

    return `${idade} ${unidade}`;
}

// mostra lugar pra digitar se selecionado "Outra" na cor
function atualizarOutraCor() {
    const outraCor = inCorOutra.checked;

    campoOutraCor.hidden = !outraCor;
    inOutraCor.required = outraCor;
    inOutraCor.disabled = !outraCor;

    if (!outraCor) {
        inOutraCor.value = "";
    }
}

function recuperarCores() {
    const cores = [];

    opcoesCor.forEach(opcao => {
        if (opcao.checked) {
            if (opcao.value === "Outra") {
                cores.push(padronizarTexto(inOutraCor.value));
            } else {
                cores.push(opcao.value);
            }
        }
    });

    return cores.join(", ");
}

// vê se pelo menos uma cor foi selecionada
function validarCores() {
    const selecionadas = document.querySelectorAll('input[name="cor"]:checked');
    const valido = selecionadas.length > 0;

    erroCor.hidden = valido;
    return valido;
}

// impede a seleção de temperamentos junto com a opção desconhecida
function atualizarTemperamentos(event) {
    const opcaoSelecionada = event.target;

    if (opcaoSelecionada === inTemperamentoDesconhecido &&
        inTemperamentoDesconhecido.checked) {

        opcoesTemperamento.forEach(opcao => {
            if (opcao !== inTemperamentoDesconhecido) {
                opcao.checked = false;
            }
        });

    } else if (opcaoSelecionada.checked) {
        inTemperamentoDesconhecido.checked = false;
    }
}

function recuperarTemperamentos() {
    const temperamentos = [];

    opcoesTemperamento.forEach(opcao => {
        if (opcao.checked) {
            temperamentos.push(opcao.value);
        }
    });

    return temperamentos.join(", ") || "Não informado";
}

// preenche os dados de contato com as informações da conta
function preencherContato(usuario) {
    document.getElementById("inResponsavel").value = usuario.nome;
    document.getElementById("inEmailContato").value = usuario.email;

    let telefone = (usuario.telefone || "").replace(/\D/g, "");

    // adiciona o código do Brasil caso não exista
    if (telefone.length === 10 || telefone.length === 11) {
        telefone = "55" + telefone;
    }

    document.getElementById("inTelefoneContato").value = formatarTelefone(telefone || "55");
}

// permite editar apenas publicações ativas pertencentes à conta conectada
function recuperarPublicacaoEdicao(usuario) {
    const publicacoes = lerPublicacoes();

    return publicacoes.find(publicacao =>
        publicacao.id === idPublicacao &&
        publicacao.responsavelEmail === usuario.email &&
        publicacao.status === "Ativo"
    ) || null;
}

// altera os textos da página para o modo de edição
function prepararModoEdicao() {
    document.title = "Rede Pata | Editar publicação";

    document.getElementById("publicar-titulo").textContent =
        "Editar publicação";

    document.getElementById("publicar-descricao").textContent =
        "Atualize as informações do animal que você publicou.";

    document.getElementById("publicar-tipo-descricao").textContent =
        "O tipo da publicação não pode ser alterado.";

    document.getElementById("publicar-voltar").href = "conta.html";
    document.getElementById("publicar-cancelar").href = "conta.html";

    document.getElementById("publicar-enviar-texto").textContent =
        "Salvar alterações";

    document.getElementById("publicar-enviar-icone").setAttribute(
        "name", "checkmark-circle"
    );
}

// preenche um campo com o valor salvo na publicação
function preencherCampo(id, valor) {
    document.getElementById(id).value = valor ?? "";
}

// recupera a raça salva na publicação
function preencherRaca(publicacao) {
    atualizarRacas();

    const raca = publicacao.raca;
    const racas = racasPorEspecie[inEspecie.value] || [];

    if (!raca || raca === "Não informado") {
        inRaca.value = "Não sei informar";
    } else if (racas.includes(raca) && raca !== "Outra") {
        inRaca.value = raca;
    } else {
        inRaca.value = "Outra";
    }

    atualizarOutraRaca();

    if (inRaca.value === "Outra") {
        inOutraRaca.value = raca;
    }
}

// separa a idade salva em número e unidade
function preencherIdade(idade) {
    const resultado = (idade || "").match(
        /^(\d+)\s+(dia|dias|mês|meses|ano|anos)$/
    );

    if (!resultado) {
        inIdadeDesconhecida.checked = true;
        atualizarIdade();
        return;
    }

    const unidades = {
        dia: "dias",
        dias: "dias",
        mês: "meses",
        meses: "meses",
        ano: "anos",
        anos: "anos"
    };

    inIdadeDesconhecida.checked = false;
    inUnidadeIdade.value = unidades[resultado[2]];
    inIdade.value = resultado[1];

    atualizarIdade();
}

// recupera as cores selecionadas anteriormente
function preencherCores(cor) {
    const cores = (cor || "")
        .split(",")
        .map(valor => valor.trim())
        .filter(Boolean);

    const coresDisponiveis = Array.from(opcoesCor)
        .filter(opcao => opcao.value !== "Outra")
        .map(opcao => opcao.value);

    opcoesCor.forEach(opcao => {
        opcao.checked = cores.includes(opcao.value);
    });

    const outrasCores = cores.filter(
        valor => !coresDisponiveis.includes(valor)
    );

    inCorOutra.checked = outrasCores.length > 0;

    atualizarOutraCor();

    if (inCorOutra.checked) {
        inOutraCor.value = outrasCores.join(", ");
    }
}

// recupera os temperamentos selecionados anteriormente
function preencherTemperamentos(temperamento) {
    const temperamentos = (temperamento || "Não informado")
        .split(",")
        .map(valor => valor.trim());

    opcoesTemperamento.forEach(opcao => {
        opcao.checked = temperamentos.includes(opcao.value);
    });

    if (inTemperamentoDesconhecido.checked) {
        opcoesTemperamento.forEach(opcao => {
            if (opcao !== inTemperamentoDesconhecido) {
                opcao.checked = false;
            }
        });
    }
}

// converte a data salva para o formato aceito pelo input
function recuperarDataFormulario(data) {
    if (!data || data === "Não informado") {
        return "";
    }

    const [dia, mes, ano] = data.split("/");

    if (!dia || !mes || !ano) {
        return "";
    }

    return `${ano}-${mes}-${dia}`;
}

// preenche o formulário com as informações da publicação
function preencherPublicacao(publicacao) {
    tiposPublicacao.forEach(tipo => {
        tipo.checked = tipo.value === publicacao.tipo;
        tipo.disabled = true;
    });

    atualizarFormulario();

    preencherCampo(
        "inNomeAnimal",
        publicacao.nome === "Sem nome" ? "" : publicacao.nome
    );

    preencherCampo("inEspecie", publicacao.especie);
    preencherRaca(publicacao);

    preencherCampo("inSexo", publicacao.sexo);
    preencherIdade(publicacao.idade);
    preencherCampo("inPorte", publicacao.porte);

    preencherCores(publicacao.cor);
    preencherTemperamentos(publicacao.temperamento);

    preencherCampo("inCaracteristicas", publicacao.caracteristicas);
    preencherCampo("inCastrado", publicacao.castrado);
    preencherCampo("inVacinado", publicacao.vacinado);
    preencherCampo("inColeira", publicacao.coleira);

    preencherCampo("inEstado", publicacao.estado);
    preencherCampo("inCidade", publicacao.cidade);
    preencherCampo("inBairro", publicacao.bairro);
    preencherCampo("inLocalDetalhado", publicacao.localDetalhado);

    preencherCampo("inData", recuperarDataFormulario(publicacao.data));
    preencherCampo("inHorario", publicacao.horario);
    preencherCampo("inDescricao", publicacao.descricao);

    preencherCampo("inResponsavel", publicacao.responsavel);
    preencherCampo("inEmailContato", publicacao.email);

    let telefone = (publicacao.telefone || "").replace(/\D/g, "");

    if (telefone.length === 10 || telefone.length === 11) {
        telefone = "55" + telefone;
    }

    preencherCampo("inTelefoneContato", formatarTelefone(telefone || "55"));

    document.getElementById("inConfirmacao").checked = false;
}

// prepara a página de publicação, ou seja, verifica se o usuário está conectado
document.addEventListener("DOMContentLoaded", () => {
    const usuario = recuperarUsuario();

    // impede publicações sem uma conta conectada
    if (!usuario) {
        localStorage.removeItem("usuarioLogado");

        alert("Você precisa entrar na sua conta para publicar um animal.");

        window.location.href = "login.html";
        return;
    }

    preencherContato(usuario);

    // aplica a formatação de telefone durante a digitação
    aplicarMascaraTelefone(document.getElementById("inTelefoneContato"));

    // impede a seleção de datas futuras
    const hoje = new Date();

    const ano = hoje.getFullYear();
    const mes = String(hoje.getMonth() + 1).padStart(2, "0");
    const dia = String(hoje.getDate()).padStart(2, "0");

    inData.max = `${ano}-${mes}-${dia}`;

    // identifica mudanças no tipo da publicação
    tiposPublicacao.forEach(tipo => {
        tipo.addEventListener("change", atualizarFormulario);
    });

    // identifica mudanças na espécie e na raça
    inEspecie.addEventListener("change", atualizarRacas);
    inRaca.addEventListener("change", atualizarOutraRaca);

    // identifica mudanças nos campos de idade
    inIdadeDesconhecida.addEventListener("change", atualizarIdade);
    inUnidadeIdade.addEventListener("change", atualizarLimiteIdade);
    inIdade.addEventListener("input", limitarIdade);

    // identifica mudanças nas cores selecionadas
    opcoesCor.forEach(opcao => {
        opcao.addEventListener("change", () => {
            atualizarOutraCor();
            validarCores();
        });
    });

    // identifica mudanças nos temperamentos selecionados
    opcoesTemperamento.forEach(opcao => {
        opcao.addEventListener("change", atualizarTemperamentos);
    });

    botaoRestaurarContato.addEventListener("click", () => {
        const usuarioAtual = recuperarUsuario();

        if (usuarioAtual) {
            preencherContato(usuarioAtual);
        }
    });

    atualizarFormulario();
    atualizarRacas();
    atualizarIdade();
    atualizarOutraCor();

    // verifica se o formulário está sendo usado para edição
    if (modoEdicao) {
        const publicacao = recuperarPublicacaoEdicao(usuario);

        if (!publicacao) {
            alert("Publicação não encontrada ou indisponível para edição.");
            window.location.href = "conta.html";
            return;
        }

        prepararModoEdicao();
        preencherPublicacao(publicacao);
    }
});

// recupera o valor de um campo do formulário, ou seja, retorna um valor padrão caso o campo esteja vazio
function valorCampo(id, valorPadrao = "Não informado") {
    const valor = document.getElementById(id).value.trim();

    return valor || valorPadrao;
}

// remove espaços desnecessários e padroniza a primeira letra
function padronizarTexto(texto) {
    const textoLimpo = texto.trim().replace(/\s+/g, " ");

    if (!textoLimpo) {
        return "";
    }

    return textoLimpo.charAt(0).toUpperCase() + textoLimpo.slice(1);
}

function formatarData(data) {
    if (!data) {
        return "Não informado";
    }

    const [ano, mes, dia] = data.split("-");
    return `${dia}/${mes}/${ano}`;
}

function validarCamposTexto() {
    const campos = formPublicar.querySelectorAll(
        'input[required]:not([type="checkbox"]):not([type="radio"]), textarea[required]'
    );

    for (const campo of campos) {
        if (!campo.disabled && !campo.value.trim()) {
            campo.focus();

            alert("Preencha todos os campos obrigatórios.");
            return false;
        }
    }

    return true;
}

// valida o formato brasileiro do telefone antes de salvar a publicação
function validarTelefone() {
    const campoTelefone = document.getElementById("inTelefoneContato");

    if (!telefoneValido(campoTelefone.value)) {
        alert("Informe um telefone brasileiro válido com DDI e DDD.");

        campoTelefone.focus();
        return false;
    }

    return true;
}

// salva a publicação do animal
formPublicar.addEventListener("submit", event => {
    event.preventDefault();

    const usuario = recuperarUsuario();

    // verifica novamente se o usuário está conectado
    if (!usuario) {
        localStorage.removeItem("usuarioLogado");
        window.location.href = "login.html";
        return;
    }

    if (!validarCamposTexto()) {
        return;
    }

    if (!validarCores()) {
        erroCor.scrollIntoView({
            block: "center"
        });

        opcoesCor[0].focus();
        return;
    }

    if (!validarTelefone()) {
        return;
    }

    if (!document.getElementById("inConfirmacao").checked) {
        alert("Confirme as informações antes de publicar.");
        return;
    }

    // recupera as publicações existentes
    const publicacoes = lerPublicacoes();

    let indicePublicacao = -1;
    let publicacaoOriginal = null;

    // procura a publicação original quando estiver editando
    if (modoEdicao) {
        indicePublicacao = publicacoes.findIndex(publicacao =>
            publicacao.id === idPublicacao &&
            publicacao.responsavelEmail === usuario.email &&
            publicacao.status === "Ativo"
        );

        if (indicePublicacao === -1) {
            alert("Publicação não encontrada ou indisponível para edição.");
            window.location.href = "conta.html";
            return;
        }

        publicacaoOriginal = publicacoes[indicePublicacao];
    }

    // recupera o tipo selecionado
    const tipo = modoEdicao
        ? publicacaoOriginal.tipo
        : document.querySelector('input[name="tipo"]:checked').value;

    const paraAdocao = tipo === "Para adoção";

    const estado = valorCampo("inEstado");
    const cidade = padronizarTexto(valorCampo("inCidade"));
    const bairro = padronizarTexto(valorCampo("inBairro"));

    // preserva os dados originais durante a edição e substitui os campos alterados
    const publicacao = {
        ...publicacaoOriginal,

        id: modoEdicao
            ? publicacaoOriginal.id
            : crypto.randomUUID(),

        tipo: tipo,

        status: modoEdicao
            ? publicacaoOriginal.status
            : "Ativo",

        nome: padronizarTexto(valorCampo("inNomeAnimal", "Sem nome")),
        especie: valorCampo("inEspecie"),
        raca: recuperarRaca(),
        sexo: valorCampo("inSexo"),
        idade: recuperarIdade(),
        porte: valorCampo("inPorte"),
        cor: recuperarCores(),

        castrado: valorCampo("inCastrado"),
        vacinado: valorCampo("inVacinado"),

        coleira: paraAdocao
            ? ""
            : valorCampo("inColeira"),

        temperamento: recuperarTemperamentos(),

        estado: estado,
        cidade: cidade,
        bairro: bairro,

        local: `${cidade} - ${estado}`,
        localDetalhado: valorCampo("inLocalDetalhado", ""),

        data: paraAdocao
            ? ""
            : formatarData(inData.value),

        horario: paraAdocao
            ? ""
            : valorCampo("inHorario", ""),

        descricao: valorCampo("inDescricao"),
        caracteristicas: valorCampo("inCaracteristicas", ""),

        // o envio de imagens é simulado nesta versão do projeto
        imagem: modoEdicao ? publicacaoOriginal.imagem : null,

        responsavel: valorCampo("inResponsavel"),
        telefone: valorCampo("inTelefoneContato"),
        email: valorCampo("inEmailContato", ""),

        responsavelEmail: usuario.email,

        dataPublicacao: modoEdicao
            ? publicacaoOriginal.dataPublicacao
            : new Date().toISOString()
    };

    // atualiza a publicação existente ou adiciona uma nova
    if (modoEdicao) {
        publicacao.dataEdicao = new Date().toISOString();
        publicacoes[indicePublicacao] = publicacao;
    } else {
        publicacoes.push(publicacao);
    }

    // salva a lista atualizada depois de adicionar a nova publicação
    try {
        salvarPublicacoes(publicacoes);
    } catch (erro) {
        alert("Não foi possível salvar a publicação. Tente novamente.");
        return;
    }

    if (modoEdicao) {
        alert("Publicação atualizada com sucesso!");
        window.location.href = "conta.html";
        return;
    }

    alert("Animal publicado com sucesso!");

    if (paraAdocao) {
        window.location.href = "adocao.html";
    } else {
        window.location.href = "index.html";
    }
});