// formata o telefone e limita a quantidade de dígitos
function formatarTelefone(valor) {
    const numeros = valor.replace(/\D/g, "").slice(0, 13);

    if (!numeros) {
        return "";
    }

    const ddi = numeros.slice(0, 2);
    const ddd = numeros.slice(2, 4);

    let telefone = numeros.slice(4);

    const celular = telefone.startsWith("9");
    const limite = celular ? 9 : 8;
    const posicaoHifen = celular ? 5 : 4;

    telefone = telefone.slice(0, limite);

    let resultado = `(+${ddi}`;

    if (ddi.length === 2) {
        resultado += ")";
    }

    if (ddd) {
        resultado += ` ${ddd}`;
    }

    if (telefone) {
        resultado += ` ${telefone.slice(0, posicaoHifen)}`;
    }

    if (telefone.length > posicaoHifen) {
        resultado += `-${telefone.slice(posicaoHifen)}`;
    }

    return resultado;
}

// verifica se o telefone segue o padrão brasileiro
function telefoneValido(valor) {
    const numeros = valor.replace(/\D/g, "");

    return /^55[1-9]{2}(9\d{8}|[2-5]\d{7})$/.test(numeros);
}

// aplica a formatação durante a digitação
function aplicarMascaraTelefone(campo) {
    if (!campo) {
        return;
    }

    campo.addEventListener("input", () => {
        campo.value = formatarTelefone(campo.value);
    });
}

// identifica a página atual e movimenta o indicador da bottom bar
function atualizarBottomBar(animar = false, indiceAnterior = 0) {
    const abas = document.querySelectorAll(".tab");
    const indicador = document.querySelector(".tab-indicador");

    if (!indicador || abas.length === 0) {
        return;
    }

    const paginaAtual = window.location.pathname.split("/").pop() || "index.html";
    let indiceAtivo = 0;

    abas.forEach((aba, index) => {
        const destino = new URL(aba.href, window.location.href)
            .pathname.split("/").pop();

        if (destino === paginaAtual) {
            aba.classList.add("ativo");
            aba.setAttribute("aria-current", "page");
            indiceAtivo = index;
        } else {
            aba.classList.remove("ativo");
            aba.removeAttribute("aria-current");
        }
    });

    if (animar) {
        // posiciona o indicador na aba anterior
        indicador.style.transition = "none";
        indicador.style.transform = `translateX(${indiceAnterior * 100}%)`;

        // força o navegador a registrar a posição inicial
        indicador.offsetWidth;

        // restaura a animação e movimenta até a aba atual
        indicador.style.transition = "";
    }

    indicador.style.transform = `translateX(${indiceAtivo * 100}%)`;
}

// preserva a aba anterior e o destino para continuar a animação na próxima página
document.addEventListener("DOMContentLoaded", () => {
    const abas = document.querySelectorAll(".tab");

    abas.forEach(aba => {
        aba.addEventListener("click", () => {
            const paginaDestino = new URL(aba.href, window.location.href)
                .pathname.split("/").pop();

            const abaAtiva = document.querySelector(".tab.ativo");
            const indiceAnterior = abaAtiva
                ? Array.from(abas).indexOf(abaAtiva)
                : 0;

            sessionStorage.setItem("bottomBarTransicao", JSON.stringify({
                paginaDestino: paginaDestino,
                indiceAnterior: indiceAnterior
            }));
        });
    });

    // verifica se existe uma transição iniciada em outra página
    const transicao = sessionStorage.getItem("bottomBarTransicao");

    if (transicao) {
        sessionStorage.removeItem("bottomBarTransicao");

        const dados = JSON.parse(transicao);
        const paginaAtual = window.location.pathname.split("/").pop() || "index.html";

        if (dados.paginaDestino === paginaAtual) {
            atualizarBottomBar(true, dados.indiceAnterior);
        } else {
            atualizarBottomBar();
        }
    } else {
        atualizarBottomBar();
    }
});

// atualiza a barra quando a página é restaurada pelo histórico
window.addEventListener("pageshow", event => {
    if (event.persisted) {
        atualizarBottomBar();
    }
});

// muda "entrar" para o nome do usuário logado
document.addEventListener("DOMContentLoaded", () => {
    const linkConta = document.querySelector(".conta");
    const textoConta = document.getElementById("texto-conta");

    if (!linkConta || !textoConta) {
        return;
    }

    // verifica se existe um usuário conectado
    const sessao = JSON.parse(localStorage.getItem("usuarioLogado"));

    if (sessao) {
        textoConta.textContent = sessao.nome;
        linkConta.href = "conta.html";
    } else {
        textoConta.textContent = "Entrar";
        linkConta.href = "login.html";
    }
});

// localiza o cadastro completo a partir do e-mail armazenado na sessão
function recuperarUsuario() {
    const sessao = JSON.parse(localStorage.getItem("usuarioLogado"));

    if (!sessao) {
        return null;
    }

    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    return usuarios.find(usuario => usuario.email === sessao.email) || null;
}

function lerPublicacoes() {
    return JSON.parse(localStorage.getItem("publicacoes")) || [];
}

function salvarPublicacoes(publicacoes) {
    localStorage.setItem("publicacoes", JSON.stringify(publicacoes));
}