# 🐾 Rede Pata

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Status](https://img.shields.io/badge/Status-Protótipo-436453?style=flat-square)

## 📖 Sobre o projeto

O Rede Pata é uma plataforma web desenvolvida como parte de um projeto de extensão universitária, voltada à causa animal e à conscientização sobre a proteção e o bem-estar dos animais.

O projeto foi desenvolvido tendo como referência a ONG Paraíso da Cacau & Cãopanheiros, com o objetivo de facilitar a divulgação de animais perdidos, encontrados e disponíveis para adoção, aproximando a comunidade da causa animal.

## 🎯 Objetivos

- Facilitar a divulgação de animais perdidos e encontrados.
- Incentivar a adoção responsável.
- Aproximar tutores, adotantes e a comunidade.
- Promover a conscientização sobre a proteção animal.
- Aplicar os conhecimentos adquiridos durante a graduação no desenvolvimento de uma solução de impacto social.

## ✨ Funcionalidades

### Feed de animais

- Visualização de animais perdidos e encontrados.
- Geração dinâmica de cards.
- Busca por nome, espécie e localização.
- Filtros por categoria.
- Contador de resultados.
- Modal com informações detalhadas e opções de contato.

### Adoção

- Visualização de animais disponíveis para adoção.
- Busca e filtragem de animais.
- Informações detalhadas sobre cada animal.
- Contato com o responsável pela publicação.

### Cadastro e autenticação

- Cadastro de usuários.
- Login e logout.
- Validação de formulários.
- Simulação de sessão de usuário.

### Publicação de animais

- Cadastro de animais perdidos ou disponíveis para adoção.
- Formulário dinâmico conforme as características do animal.
- Validação dos dados informados.
- Simulação de envio de imagens.
- Integração das publicações com o Feed e a página de Adoção.

### Gerenciamento da conta

- Visualização das próprias publicações.
- Edição e exclusão de publicações.
- Alteração do status das publicações.
- Atualização dos dados pessoais.
- Alteração de senha.
- Exclusão da conta.

### Páginas informativas

- Apresentação do projeto e da ONG.
- FAQ com perguntas frequentes.

## 🛠️ Tecnologias utilizadas

| Tecnologia | Finalidade |
| --- | --- |
| HTML5 | Estrutura das páginas |
| CSS3 | Estilização e responsividade |
| JavaScript | Interatividade e lógica da aplicação |
| LocalStorage | Armazenamento local de dados |
| JSON | Serialização e recuperação de dados |
| Ionicons | Biblioteca de ícones |
| Google Fonts | Tipografia |

## 📁 Estrutura do projeto

```text
rede-pata/
├── assets/
│   ├── css/
│   │   ├── autenticacao.css
│   │   ├── componentes.css
│   │   ├── conta.css
│   │   ├── faq.css
│   │   ├── global.css
│   │   ├── publicar.css
│   │   └── sobre.css
│   ├── img/
│   │   ├── animais/
│   │   └── icons/
│   └── js/
│       ├── animais.js
│       ├── autenticacao.js
│       ├── conta.js
│       ├── feed.js
│       ├── global.js
│       └── publicar.js
├── adocao.html
├── cadastro.html
├── conta.html
├── faq.html
├── index.html
├── login.html
├── publicar.html
├── sobre.html
└── README.md
```

## 🚀 Instalação e execução

### Pré-requisitos

- [Git](https://git-scm.com/) (para clonar o repositório).
- [Visual Studio Code](https://code.visualstudio.com/).
- Extensão Live Server para o Visual Studio Code.
- Navegador web atualizado.

### Executando localmente

1. Clone o repositório:

   ```bash
   git clone https://github.com/helogigante/rede-pata.git
   ```

2. Acesse a pasta do projeto:

   ```bash
   cd rede-pata
   ```

3. Abra o projeto no Visual Studio Code:

   ```bash
   code .
   ```

4. Instale a extensão Live Server, caso ainda não esteja instalada.

5. Clique com o botão direito sobre o arquivo `index.html` e selecione **Open with Live Server**.

O projeto será aberto automaticamente no navegador.

Não é necessário instalar dependências, configurar um banco de dados ou executar um servidor backend.

## 💾 Armazenamento de dados

O projeto utiliza o `localStorage` do navegador para armazenar usuários, sessões e publicações.

As principais chaves utilizadas são:

| Chave | Finalidade |
| --- | --- |
| `usuarios` | Armazenamento dos usuários cadastrados |
| `usuarioLogado` | Identificação do usuário autenticado |
| `publicacoes` | Armazenamento das publicações realizadas |

Os dados são convertidos para JSON antes de serem armazenados e recuperados pelo JavaScript quando necessário.

## ⚠️ Limitações

O Rede Pata é um protótipo acadêmico desenvolvido exclusivamente com tecnologias front-end.

- Não possui backend ou banco de dados externo.
- Os dados ficam armazenados apenas no navegador utilizado.
- As publicações não são compartilhadas entre usuários de dispositivos diferentes.
- A autenticação é simulada.
- As senhas não possuem proteção criptográfica adequada.
- O envio de imagens é simulado.
- Não deve ser utilizado com dados pessoais ou credenciais reais.

Para uma implementação em produção, seria necessário desenvolver um backend, integrar um banco de dados e implementar mecanismos adequados de autenticação, segurança e armazenamento de imagens.

## 📷 Imagens e dados demonstrativos

As fotografias dos animais utilizadas neste projeto foram obtidas na plataforma [Pexels](https://www.pexels.com/pt-br/) e são utilizadas de acordo com sua [licença de uso](https://www.pexels.com/pt-br/license/).

As imagens possuem caráter exclusivamente ilustrativo. Os nomes, descrições, informações de contato e ocorrências
apresentados nos anúncios demonstrativos são fictícios e não representam casos reais de animais perdidos, encontrados ou disponíveis para adoção.

## 📌 Finalidade acadêmica

Este projeto foi desenvolvido com finalidade educacional, buscando aplicar conhecimentos de desenvolvimento web na criação de uma solução voltada à comunidade e à causa animal.

---

<p align="center">
  <img src="./assets/img/icons/rede-pata.png" width="70" alt="Logo Rede Pata">
</p>

<p align="center">
  <strong>Rede Pata — Conectando pessoas e protegendo animais.</strong>
</p>
