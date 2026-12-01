// identifica se a página atual é a de adoção
const paginaAdocao = window.location.pathname.split("/").pop() === "adocao.html";

let filtroTipo = paginaAdocao ? "Todos" : "Perdido";
let termoBusca = "";

// tira acentos e deixa em minúsculas
function normalizar(texto) {

    return (texto || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

// verifica se uma informação possui conteúdo válido
function possuiConteudo(valor) {
    const texto = normalizar(String(valor || "").trim());

    return texto !== "" && texto !== "nao informado" && texto !== "nao se aplica" && texto !== "nao sei informar";
}

// animais perdidos que foram encontrados passam a aparecer na categoria Encontrado
function recuperarTipoAnimal(animal) {
    if (animal.tipo === "Perdido" && animal.status === "Encontrado") {
        return "Encontrado";
    }

    return animal.tipo;
}

function recuperarDataTipo(animal) {
    if (animal.tipo === "Perdido" && animal.status === "Encontrado") {
        return "Desapareceu em";
    }

    if (animal.dataTipo) {
        return animal.dataTipo;
    }

    if (animal.tipo === "Encontrado") {
        return "Encontrado em";
    }

    return "Desapareceu em";
}

// verifica se o animal deve aparecer na página atual
function animalDisponivel(animal) {
    if (paginaAdocao) {
        return animal.tipo === "Para adoção" &&
            animal.status === "Ativo";
    }

    return (
        animal.tipo === "Perdido" ||
        animal.tipo === "Encontrado"
    ) && (
        !animal.status ||
        animal.status === "Ativo" ||
        animal.status === "Encontrado"
    );
}

// recupera os animais publicados pelos usuários
function recuperarPublicacoes() {
    return lerPublicacoes()
        .filter(animalDisponivel)
        .sort((a, b) => {
            return new Date(b.dataPublicacao || 0) -
                new Date(a.dataPublicacao || 0);
        });
}

// combina as publicações dos usuários com os animais demonstrativos
function recuperarAnimaisFeed() {
    const publicacoes = recuperarPublicacoes();

    const demonstracoes = typeof animaisDemonstracao !== "undefined" ? animaisDemonstracao.filter(animalDisponivel) : [];

    return [...publicacoes, ...demonstracoes];
}

// cria a representação de um animal sem imagem
function criarImagemAusente() {
    const imagemAusente = document.createElement("div");
    imagemAusente.className = "imagem-ausente";

    const icone = document.createElement("ion-icon");
    icone.setAttribute("name", "paw-outline");
    icone.setAttribute("aria-hidden", "true");

    imagemAusente.appendChild(icone);

    return imagemAusente;
}

// define a classe utilizada na etiqueta do animal
function recuperarClasseEtiqueta(tipo) {
    if (tipo === "Para adoção") {
        return "adocao";
    }

    return tipo.toLowerCase();
}

// cria um card usando as informações de um animal
function criarCard(animal) {
    const card = document.createElement("a");
    card.href = "#";
    card.className = "animal-card";

    // armazena os dados do animal no card para preencher o modal posteriormente
    Object.entries(animal).forEach(([chave, valor]) => {
        card.dataset[chave] = valor ?? "";
    });

    const tipoAnimal = recuperarTipoAnimal(animal);
    card.dataset.tipoExibicao = tipoAnimal;

    const imagemCard = document.createElement("div");
    imagemCard.className = "imagem-card";

    // usa a patinha quando o animal não possui foto
    if (possuiConteudo(animal.imagem)) {
        const imagem = document.createElement("img");

        imagem.alt = "Foto de " + (animal.nome || "animal");

        // usa a patinha caso a imagem não seja carregada
        imagem.addEventListener("error", () => {
            imagem.replaceWith(criarImagemAusente());
        });

        imagem.src = animal.imagem;
        imagemCard.appendChild(imagem);

    } else {
        imagemCard.appendChild(criarImagemAusente());
    }

    const etiqueta = document.createElement("span");
    etiqueta.className = "etiqueta " + recuperarClasseEtiqueta(tipoAnimal);
    etiqueta.textContent = tipoAnimal;

    imagemCard.appendChild(etiqueta);

    const info = document.createElement("div");
    info.className = "card-info";

    const titulo = document.createElement("h2");
    titulo.textContent = animal.nome || "Não identificado";

    const chips = document.createElement("div");
    chips.className = "card-chips";

    const informacoesChips = paginaAdocao
        ? [animal.especie, animal.porte, animal.idade]
        : [animal.especie, animal.porte];

    informacoesChips
        .filter(possuiConteudo)
        .forEach(texto => {
            const chip = document.createElement("span");
            chip.textContent = texto;
            chips.appendChild(chip);
        });

    const local = document.createElement("p");
    const iconeLocal = document.createElement("ion-icon");
    iconeLocal.setAttribute("name", "location");

    local.append(
        iconeLocal,
        document.createTextNode(animal.local || "Local não informado")
    );

    info.append(titulo, chips, local);

    // exibe a data somente quando estiver disponível
    if (!paginaAdocao && possuiConteudo(animal.data)) {
        const data = document.createElement("small");

        const iconeData = document.createElement("ion-icon");
        iconeData.setAttribute("name", "calendar");

        data.append(
            iconeData,
            document.createTextNode(
                recuperarDataTipo(animal) + " " + animal.data
            )
        );

        info.appendChild(data);
    }

    card.append(imagemCard, info);
    return card;
}

// mostra só os cards que combinam com o filtro e com a busca
function aplicarFiltros() {
    const cards = document.querySelectorAll(".animal-card");
    const busca = normalizar(termoBusca);
    let visiveis = 0;

    cards.forEach(card => {
        const d = card.dataset;

        const tipoOk = paginaAdocao
            ? filtroTipo === "Todos" || d.especie === filtroTipo
            : d.tipoExibicao === filtroTipo;

        // define quais informações do animal podem ser encontradas pela busca
        const texto = normalizar(
            [d.nome, d.especie, d.local, d.bairro].join(" ")
        );

        const buscaOk = texto.includes(busca);
        const mostrar = tipoOk && buscaOk;

        card.style.display = mostrar ? "block" : "none";

        if (mostrar) {
            visiveis++;
        }
    });

    const vazio = document.getElementById("estado-vazio");

    if (vazio) {
        vazio.hidden = visiveis !== 0;
    }

    const contador = document.getElementById("contador");

    if (contador) {
        contador.textContent = visiveis + (visiveis === 1 ? " animal" : " animais");
    }
}

// chamada pelos botões (perdidos/encontrados)
function filtrar(tipo, botaoSelecionado) {
    filtroTipo = tipo;

    document.querySelectorAll(".filtro").forEach(botao => {
        botao.classList.remove("ativo");
    });

    if (botaoSelecionado) {
        botaoSelecionado.classList.add("ativo");
    }

    aplicarFiltros();
}

// informações do animal na janela pop-up
document.addEventListener("DOMContentLoaded", () => {
    const grade = document.querySelector(".cards-grid");
    const modal = document.getElementById("modal-animal");
    const botaoFechar = document.getElementById("fechar-modal");
    let ultimoCardSelecionado = null;

    // cria os cards a partir da lista de animais demonstrativos
    // também inclui os animais publicados pelos usuários
    if (grade) {
        const animais = recuperarAnimaisFeed();

        animais.forEach(animal => {
            grade.appendChild(criarCard(animal));
        });
    }

    // esse campo é usado para informações obrigatórias, que sempre devem ser exibidas
    function preencherCampo(id, valor) {
        const campo = document.getElementById(id);

        if (campo) {
            campo.textContent = valor || "Não informado";
        }
    }

    // preenche um campo opcional e oculta sua seção quando não houver conteúdo
    function preencherCampoOpcional(idCampo, idSecao, valor) {
        const campo = document.getElementById(idCampo);
        const secao = document.getElementById(idSecao);

        const exibir = possuiConteudo(valor);

        if (campo) {
            campo.textContent = exibir ? valor : "";
        }

        if (secao) {
            secao.hidden = !exibir;
        }
    }

    function atualizarImagemModal(dados) {
        const imagem = document.getElementById("modal-imagem");
        const imagemAusente = document.getElementById("modal-imagem-ausente");

        if (!imagem || !imagemAusente) {
            return;
        }

        const possuiImagem = possuiConteudo(dados.imagem);

        imagem.hidden = !possuiImagem;
        imagemAusente.hidden = possuiImagem;

        if (possuiImagem) {
            imagem.alt = "Foto de " + (dados.nome || "animal");

            // usa a patinha caso a imagem não seja carregada
            imagem.onerror = () => {
                imagem.hidden = true;
                imagemAusente.hidden = false;
            };

            imagem.src = dados.imagem;

        } else {
            imagem.removeAttribute("src");
        }
    }

    // atualiza os dados e botões de contato
    function atualizarContato(dados) {
        preencherCampo("modal-responsavel", dados.responsavel);

        const telefoneTexto = document.getElementById("modal-telefone-texto");
        const emailTexto = document.getElementById("modal-email-texto");

        const botaoWhatsApp = document.getElementById("botao-whatsapp");
        const botaoLigar = document.getElementById("botao-ligar");
        const botaoEmail = document.getElementById("botao-email");

        const telefone = dados.telefone || "";

        // remove caracteres que não sejam números
        let numeroLimpo = telefone.replace(/\D/g, "");

        // adiciona o código do Brasil caso não exista
        if (numeroLimpo.length === 10 || numeroLimpo.length === 11) {
            numeroLimpo = "55" + numeroLimpo;
        }

        const numeroValido = telefoneValido(numeroLimpo);

        if (telefoneTexto) {
            telefoneTexto.hidden = !numeroValido;

            telefoneTexto.textContent = numeroValido
                ? "Telefone: " + formatarTelefone(numeroLimpo)
                : "";
        }

        // whatsApp
        if (botaoWhatsApp) {
            botaoWhatsApp.hidden = !numeroValido;

            if (numeroValido) {
                botaoWhatsApp.href = "https://wa.me/" + numeroLimpo;
            } else {
                botaoWhatsApp.removeAttribute("href");
            }
        }

        // ligação
        if (botaoLigar) {
            botaoLigar.hidden = !numeroValido;

            if (numeroValido) {
                botaoLigar.href = "tel:+" + numeroLimpo;
            } else {
                botaoLigar.removeAttribute("href");
            }
        }

        const email = dados.email || "";
        const possuiEmail = possuiConteudo(email);

        if (emailTexto) {
            emailTexto.hidden = !possuiEmail;

            emailTexto.textContent = possuiEmail
                ? "E-mail: " + email
                : "";
        }

        if (botaoEmail) {
            botaoEmail.hidden = !possuiEmail;

            if (possuiEmail) {
                botaoEmail.href = "mailto:" + email;
            } else {
                botaoEmail.removeAttribute("href");
            }
        }
    }

    // captura o clique na grade e identifica o card selecionado
    if (grade) {
        grade.addEventListener("click", event => {
            const card = event.target.closest(".animal-card");

            if (!card || !card.dataset.nome) {
                return;
            }

            event.preventDefault();

            const dados = card.dataset;
            ultimoCardSelecionado = card;

            preencherCampo("modal-nome", dados.nome);
            preencherCampo("modal-local", dados.local);
            preencherCampo("modal-especie", dados.especie);
            preencherCampo("modal-raca", dados.raca);
            preencherCampo("modal-sexo", dados.sexo);
            preencherCampo("modal-idade", dados.idade);
            preencherCampo("modal-porte", dados.porte);
            preencherCampo("modal-cor", dados.cor);

            preencherCampo("modal-castrado", dados.castrado);
            preencherCampo("modal-vacinado", dados.vacinado);
            preencherCampo("modal-coleira", dados.coleira);
            preencherCampo("modal-temperamento", dados.temperamento);

            preencherCampo("modal-cidade", dados.local);
            preencherCampo("modal-bairro", dados.bairro);

            preencherCampoOpcional(
                "modal-local-detalhado",
                "detalhe-local",
                dados.localDetalhado
            );

            preencherCampo("modal-data", dados.data);

            preencherCampoOpcional(
                "modal-horario",
                "detalhe-horario",
                dados.horario
            );

            preencherCampo("modal-descricao", dados.descricao);

            preencherCampoOpcional(
                "modal-caracteristicas",
                "secao-caracteristicas",
                dados.caracteristicas
            );

            // o título da janela muda dependendo se o animal está perdido ou encontrado
            const tituloOcorrido = document.getElementById("modal-titulo-ocorrido");
            const labelData = document.getElementById("modal-label-data");

            if (tituloOcorrido) {
                if (paginaAdocao) {
                    tituloOcorrido.textContent = "Sobre a adoção";
                } else if (dados.tipo === "Perdido") {
                    tituloOcorrido.textContent = "Informações do desaparecimento";
                } else {
                    tituloOcorrido.textContent = "Informações do encontro";
                }
            }

            if (labelData) {
                if (dados.tipo === "Perdido") {
                    labelData.textContent = "Data do desaparecimento";
                } else {
                    labelData.textContent = "Data do encontro";
                }
            }

            atualizarImagemModal(dados);

            // etiqueta do tipo (perdido/encontrado) no anúncio
            const etiqueta = document.getElementById("modal-etiqueta");

            if (etiqueta) {
                etiqueta.textContent = dados.tipoExibicao;
                etiqueta.className = "etiqueta " + recuperarClasseEtiqueta(dados.tipoExibicao);
            }

            atualizarContato(dados);

            if (modal) {
                modal.classList.add("aberto");
                document.body.style.overflow = "hidden";

                // retorna o conteúdo do modal ao início
                const conteudo = modal.querySelector(".modal-conteudo");
                const modalCard = modal.querySelector(".modal-card");

                if (conteudo) conteudo.scrollTop = 0;
                if (modalCard) modalCard.scrollTop = 0;
            }

            if (botaoFechar) botaoFechar.focus();
        });
    }

    function fecharModal() {
        if (!modal) return;

        modal.classList.remove("aberto");
        document.body.style.overflow = "";

        if (ultimoCardSelecionado) {
            ultimoCardSelecionado.focus();
        }
    }

    if (botaoFechar) {
        botaoFechar.addEventListener("click", fecharModal);
    }

    // click fora da janela
    if (modal) {
        modal.addEventListener("click", event => {
            if (event.target === modal) {
                fecharModal();
            }
        });
    }

    // tecla esc
    document.addEventListener("keydown", event => {
        if (
            event.key === "Escape" &&
            modal &&
            modal.classList.contains("aberto")
        ) {
            fecharModal();
        }
    });

    // campo de busca
    const campoBusca = document.getElementById("busca");

    if (campoBusca) {
        campoBusca.addEventListener("input", () => {
            termoBusca = campoBusca.value;
            aplicarFiltros();
        });
    }

    // atualiza o contador do feed logo ao abrir a página
    aplicarFiltros();
});