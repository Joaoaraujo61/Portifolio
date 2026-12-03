/* Dados dos projetos exibidos no modal. Para editar um texto ou link, altere aqui. */
const projetos = {
    sigcon: {
        categorias: "fullstack colaborativo",
        imagemCapa: "assets/projetos/sigcon-capa.png",
        imagemModal: "assets/projetos/sigcon-capa.png",
        capa: "sigcon",
        titulo: "SIGCON — Sistema de Gerenciamento de Contratos",
        contexto: "Projeto profissional • Desenvolvimento em equipe",
        texto: "Sistema desenvolvido para apoiar a gestão e o acompanhamento de contratos administrativos do SENAC. A proposta é centralizar informações que antes eram controladas em planilhas e listas, facilitando consultas, acompanhamento de prazos e organização dos registros.",
        problema: "A gestão dependia de controles descentralizados, tornando mais difícil acompanhar contratos, fornecedores, gestores, fiscais e informações relacionadas.",
        contribuicao: "Atuação no desenvolvimento full stack, participando do levantamento de requisitos, documentação de regras de negócio e implementação de funcionalidades na interface e no back-end.",
        desafios: ["Modelagem de dados e relacionamentos entre registros", "Integração da interface Vue.js com serviços Laravel", "Validações e regras de negócio para manter a consistência das informações", "Colaboração e versionamento com Git e GitHub"],
        tags: ["Vue.js", "Vuetify", "Laravel", "PHP", "MySQL", "Git"],
        links: []
    },
    beebop: {
        categorias: "colaborativo",
        imagemCapa: "assets/projetos/beebop-capa.png",
        imagemModal: "assets/projetos/beebop-capa.png",
        capa: "beebop",
        titulo: "BeeBop — Plataforma de descoberta musical",
        contexto: "Projeto final • Programa Transforma-se (Serasa + Senac)",
        texto: "Catálogo web de músicas que permite pesquisar artistas, álbuns e faixas, ouvir prévias, avaliar, comentar e salvar favoritos. O projeto também reúne rankings, notícias e busca de letras, conectando diferentes fontes de dados musicais.",
        problema: "A proposta foi reunir descoberta musical e participação da comunidade em uma experiência única, com páginas próprias para artistas, álbuns e faixas.",
        contribuicao: "Desenvolvido em equipe como Projeto Integrador do programa Serasa Transforme-se em parceria com o SENAC-DF. O repositório documenta a construção do catálogo, suas páginas, componentes e integrações. A autenticação é simulada no navegador com localStorage e a área de playlists ainda está em desenvolvimento.",
        desafios: ["Integração com iTunes Search API e TheAudioDB para dados e imagens", "Consumo de serviços de letras (Genius e Lyrics.ovh) com proxy serverless para proteger o token", "Organização em módulos JavaScript, componentes e serviços", "Implementação de avaliações, comentários, favoritos e autenticação simulada no navegador"],
        tags: ["HTML5", "CSS3", "JavaScript ES Modules", "iTunes API", "TheAudioDB", "Vercel Functions"],
        links: [
            { rotulo: "Ver código no GitHub", url: "https://github.com/Joaoaraujo61/Beebop", github: true }
        ]
    },
    opencampus: {
        categorias: "fullstack colaborativo",
        imagemCapa: "assets/projetos/open-campus-capa.png",
        imagemModal: "assets/projetos/open-campus-capa.png",
        capa: "opencampus",
        titulo: "Open Campus — UnDF Conecta",
        contexto: "Hackathon UnDF Conecta 2026 • Projeto colaborativo",
        texto: "Plataforma web criada para aproximar a universidade de sua comunidade acadêmica, reunindo ferramentas de participação, comunicação e avaliação institucional.",
        problema: "Informações, solicitações e opiniões da comunidade acadêmica podem ficar dispersas. A proposta organiza esses fluxos em módulos dentro de uma única plataforma.",
        contribuicao: "Projeto desenvolvido por uma equipe de estudantes da UnDF. O sistema foi estruturado em módulos de Fórum, Calendário e Avaliação Institucional, com frontend e backend separados. No estado documentado pelo repositório, a autenticação ainda não é real e o usuário de avaliação é de demonstração.",
        desafios: ["Arquitetura em camadas com rotas, controllers e services", "Integração entre Vue 3, TypeScript e API REST em Express", "Modelagem e persistência com Prisma e MariaDB/MySQL", "Organização de módulos para fórum, eventos e avaliações"],
        tags: ["Vue 3", "TypeScript", "Vuetify", "Node.js", "Express", "Prisma", "MariaDB"],
        links: [
            { rotulo: "Ver código no GitHub", url: "https://github.com/Joaoaraujo61/UnDF-conecta", github: true }
        ]
    },
    hermes: {
        tituloCard: "Hermes Control Center",
        categorias: "frontend",
        imagemCapa: "assets/projetos/hermes-control-center-capa.png",
        imagemModal: "assets/projetos/hermes-control-center-capa.png",
        capa: "hermes",
        titulo: "Hermes Network Control Center",
        contexto: "Projeto pessoal • Dashboard de monitoramento",
        texto: "Dashboard visual para acompanhar a rede de agentes do Hermes, visualizar relações entre perfis e consultar a atividade das tarefas em um quadro Kanban.",
        problema: "A operação multiagente envolve perfis, estados e tarefas distribuídos. O projeto busca tornar essa estrutura mais fácil de acompanhar em uma visão centralizada.",
        contribuicao: "Desenvolvimento de uma interface com mapa interativo de agentes, painel de detalhes e atividade por perfil. A aplicação consulta uma fonte local, atualiza os dados periodicamente e diferencia dados reais, demonstração e indisponibilidade.",
        desafios: ["Visualização de nós e conexões com Vue Flow", "Atualização periódica sem redesenhar o grafo quando os dados não mudam", "Tratamento explícito de falhas, dados desatualizados e modo de demonstração", "Leitura do Kanban e organização de tarefas por perfil e estado"],
        tags: ["Vue 3", "TypeScript", "Vite", "Vue Flow", "Vitest"],
        links: [
            { rotulo: "Ver código no GitHub", url: "https://github.com/Joaoaraujo61/Hermes_Dashboard_Center", github: true }
        ]
    },
    rota: {
        categorias: "desktop colaborativo",
        imagemCapa: "assets/projetos/rota-de-fuga-capa.png",
        imagemModal: "assets/projetos/rota-de-fuga-capa.png",
        capa: "rota",
        titulo: "Rota de Fuga",
        contexto: "Projeto acadêmico • Projeto Aplicado II (UnDF)",
        texto: "Jogo desktop desenvolvido em Java para abordar a violência contra a mulher e utilizar a interação como recurso de conscientização sobre um tema social.",
        problema: "Transformar um tema social delicado em uma experiência educativa e interativa, com cuidado na forma de apresentar informações e estimular reflexão.",
        contribuicao: "Projeto desenvolvido em equipe na disciplina Projeto Aplicado II. A aplicação utiliza Java Swing para estruturar a janela, o menu e a navegação entre telas do jogo.",
        desafios: ["Organização da aplicação em telas e componentes", "Construção de uma experiência interativa em Java Swing", "Gerenciamento de áudio e trilha sonora", "Equilíbrio entre narrativa, interação e conscientização"],
        tags: ["Java", "Swing", "Desktop", "Educação"],
        links: [
            { rotulo: "Ver código no GitHub", url: "https://github.com/Joaoaraujo61/Rota-de-Fuga", github: true }
        ]
    },
    eventos: {
        tituloCard: "Gerenciador de Eventos",
        categorias: "fullstack backend",
        imagemCapa: "assets/projetos/gerenciador-eventos-capa.png",
        imagemModal: "assets/projetos/gerenciador-eventos-capa.png",
        capa: "eventos",
        titulo: "Sistema de Gerenciamento de Eventos",
        contexto: "Projeto acadêmico • Desenvolvimento de Sistemas (Senac)",
        texto: "Aplicação web para cadastrar, consultar, editar, excluir e pesquisar eventos, armazenando informações como data, horário, local e cidade.",
        problema: "Organizar o cadastro e a consulta de eventos em uma interface simples, com operações de manutenção dos registros.",
        contribuicao: "Implementação de operações CRUD em PHP com persistência em MySQL, formulários web e listagem com pesquisa por nome.",
        desafios: ["Operações SQL de inserção, consulta, atualização e exclusão", "Uso de prepared statements para consultas parametrizadas", "Integração entre PHP e MySQL", "Construção da interface com Bootstrap"],
        tags: ["PHP", "MySQL", "HTML", "CSS", "Bootstrap 5"],
        links: [
            { rotulo: "Ver código no GitHub", url: "https://github.com/Joaoaraujo61/sistema-gerenciamento-eventos", github: true }
        ]
    },
    ytdw: {
        tituloCard: "Baixador de Vídeos",
        categorias: "backend",
        imagemCapa: "assets/projetos/baixador-de-videos-capa.png",
        imagemModal: "assets/projetos/baixador-de-videos-capa.png",
        titulo: "Baixador de Vídeos",
        contexto: "Projeto pessoal",
        imagem: "assets/projetos/baixador-de-videos-capa.png",
        alt: "Tela do Baixador de Vídeos com barra de progresso",
        texto: "Aplicação para baixar vídeos do YouTube, feita com Node.js e a biblioteca yt-dlp-exec. Depois do download, o timestamp do arquivo salvo é atualizado.",
        praticei: [
            "Uso de bibliotecas externas com NPM",
            "Execução do yt-dlp a partir do Node.js",
            "Manipulação de arquivos e timestamps"
        ],
        tags: ["Node.js", "yt-dlp-exec"],
        links: [
            { rotulo: "Ver código no GitHub", url: "https://github.com/Joaoaraujo61/yt-video-downloader", github: true }
        ]
    },
    bot: {
        tituloCard: "Bot Telegram",
        categorias: "backend",
        imagemCapa: "assets/projetos/bot-capa.png",
        imagemModal: "assets/projetos/bot-capa.png",
        titulo: "Bot Telegram",
        contexto: "Projeto de extensão",
        imagem: "assets/projetos/bot-capa.png",
        alt: "Conversa com o Bot do Telegram",
        texto: "Bot do Telegram criado como projeto de extensão. Ele usa a API do Telegram para receber e responder mensagens e foi publicado em hospedagem online.",
        praticei: [
            "Consumo da API do Telegram",
            "Programação assíncrona em Node.js",
            "Hospedagem de uma aplicação"
        ],
        tags: ["Node.js", "API", "Async"],
        links: [
            { rotulo: "Ver código no GitHub", url: "https://github.com/Joaoaraujo61/bot_telegram/", github: true }
        ]
    },
    conv: {
        tituloCard: "Conversor de Moedas",
        categorias: "backend",
        imagemCapa: "assets/projetos/conversor-de-moedas-capa.png",
        imagemModal: "assets/projetos/conversor-de-moedas-capa.png",
        titulo: "Conversor de Moedas",
        contexto: "Desafio do Oracle Next Education",
        imagem: "assets/projetos/conversor-de-moedas-capa.png",
        alt: "Tela do conversor de moedas",
        texto: "Conversor de moedas em Java que consulta uma API de câmbio. Foi desenvolvido durante a formação Oracle Next Education (ONE).",
        praticei: [
            "Consulta a uma API de câmbio em Java",
            "Orientação a objetos"
        ],
        tags: ["Java", "API", "POO"],
        links: [
            { rotulo: "Ver código no GitHub", url: "https://github.com/Joaoaraujo61/Challenge-Conversor-de-Moedas", github: true }
        ]
    },
    login: {
        tituloCard: "Login Responsivo",
        categorias: "frontend",
        imagemCapa: "assets/projetos/login-responsivo-capa.png",
        imagemModal: "assets/projetos/login-responsivo-capa.png",
        titulo: "Login Responsivo",
        contexto: "Projeto de front-end",
        imagem: "assets/projetos/login-responsivo-capa.png",
        alt: "Tela de login responsiva",
        texto: "Tela de login feita só com front-end, que se adapta a celular e desktop usando media queries em CSS.",
        praticei: [
            "Layout responsivo com media queries",
            "Estrutura e estilo com HTML e CSS"
        ],
        tags: ["HTML", "CSS", "Responsivo"],
        links: [
            { rotulo: "Ver online", url: "https://joaoaraujo61.github.io/projeto-login/" }
        ]
    },
    calc: {
        tituloCard: "Calculadora",
        categorias: "frontend",
        imagemCapa: "assets/projetos/calculadora-capa.png",
        imagemModal: "assets/projetos/calculadora-capa.png",
        titulo: "Calculadora",
        contexto: "Projeto de estudo",
        imagem: "assets/projetos/calculadora-capa.png",
        alt: "Calculadora simples no navegador",
        texto: "Calculadora simples feita com HTML, CSS e JavaScript, rodando direto no navegador.",
        praticei: [
            "Lógica de programação com JavaScript",
            "Interface com HTML e CSS"
        ],
        tags: ["HTML", "CSS", "JavaScript"],
        links: [
            { rotulo: "Ver online", url: "https://joaoaraujo61.github.io/calculardora/" }
        ]
    }
};


/* ---------- Componente reutilizável de card de projeto ---------- */
const projetosEmDestaque = ["beebop", "opencampus", "sigcon", "hermes", "rota"];

function criarCardProjeto(chave, projeto) {
    const classeCapa = projeto.capa ? ` project-cover project-cover--${projeto.capa}` : "";
    const imagem = projeto.imagemCapa
        ? `<img src="${projeto.imagemCapa}" alt="${projeto.alt || `Capa do projeto ${projeto.titulo}`}" loading="lazy" onerror="this.remove()">`
        : "";
    const categorias = projeto.categorias || "";

    return `
        <article class="card" data-categoria="${categorias}">
            <div class="card__img${classeCapa}">
                ${imagem}
                <span class="card__overlay" aria-hidden="true"></span>
                <button type="button" class="card__link" data-projeto="${chave}" aria-haspopup="dialog">${projeto.nomeCard || projeto.tituloCard || projeto.titulo.split(" — ")[0]}</button>
            </div>
        </article>`;
}

function renderizarCardsProjetos() {
    document.querySelectorAll("[data-projetos]").forEach((grade) => {
        const modo = grade.dataset.projetos;
        const chaves = modo === "destaques" ? projetosEmDestaque : Object.keys(projetos);
        grade.innerHTML = chaves
            .filter((chave) => projetos[chave])
            .map((chave) => criarCardProjeto(chave, projetos[chave]))
            .join("");
    });
}

renderizarCardsProjetos();

/* ---------- Carrossel responsivo dos projetos em destaque ---------- */
function iniciarCarrosselDestaques() {
    const carrossel = document.querySelector(".secao--projetos-home .grade--galeria");
    if (!carrossel) return;

    const cards = [...carrossel.querySelectorAll(".card")];
    if (!cards.length) return;

    const atualizarCardCentral = () => {
        const centro = carrossel.scrollLeft + carrossel.clientWidth / 2;
        let maisProximo = null;
        let menorDistancia = Infinity;

        cards.forEach((card) => {
            const centroCard = card.offsetLeft + card.offsetWidth / 2;
            const distancia = Math.abs(centro - centroCard);
            if (distancia < menorDistancia) {
                menorDistancia = distancia;
                maisProximo = card;
            }
        });

        cards.forEach((card) => card.classList.toggle("is-active", card === maisProximo));
    };

    const centralizarCard = (card, comportamento = "auto") => {
        if (!card) return;
        const destino = card.offsetLeft - (carrossel.clientWidth - card.offsetWidth) / 2;
        carrossel.scrollTo({ left: destino, behavior: comportamento });
        atualizarCardCentral();
    };

    let quadroPendente = false;
    carrossel.addEventListener("scroll", () => {
        if (quadroPendente) return;
        quadroPendente = true;
        requestAnimationFrame(() => {
            atualizarCardCentral();
            quadroPendente = false;
        });
    }, { passive: true });

    window.addEventListener("resize", atualizarCardCentral, { passive: true });

    if (window.matchMedia("(max-width: 1100px)").matches) {
        requestAnimationFrame(() => centralizarCard(cards[Math.min(2, cards.length - 1)]));
    } else {
        atualizarCardCentral();
    }
}

iniciarCarrosselDestaques();


const ICONE_GITHUB = '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';
const ICONE_EXTERNO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';
const ICONE_FECHAR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

const modal = document.getElementById("modal");

function montarModal(p) {
    const lista = (p.praticei || p.desafios || []).map((i) => `<li>${i}</li>`).join("");
    const tags = p.tags.map((t) => `<li>${t}</li>`).join("");
    const imagem = p.imagemModal
        ? `<div class="modal__img"><img src="${p.imagemModal}" alt="${p.alt || p.titulo}" onerror="this.closest('.modal__img').remove()"></div>`
        : p.capa
            ? `<div class="modal__img modal__img--capa project-cover project-cover--${p.capa}" aria-hidden="true"><span>${p.titulo}</span></div>`
            : "";
    const estudos = p.problema ? `
            <h3 class="modal__sub">O problema</h3>
            <p class="modal__texto">${p.problema}</p>
            <h3 class="modal__sub">Minha participação</h3>
            <p class="modal__texto">${p.contribuicao}</p>
            <h3 class="modal__sub">Desafios e aprendizados</h3>
            <ul class="lista">${lista}</ul>` : `
            <h3 class="modal__sub">O que pratiquei</h3>
            <ul class="lista">${lista}</ul>`;
    const links = p.links
        .map((l, i) => {
            const classe = i === 0 ? "botao" : "botao botao--neutro";
            const icone = l.github ? ICONE_GITHUB : ICONE_EXTERNO;
            return `<a class="${classe}" href="${l.url}" target="_blank" rel="noopener">${icone}${l.rotulo}</a>`;
        })
        .join("");

    modal.innerHTML = `
        <button type="button" class="modal__fechar" aria-label="Fechar">${ICONE_FECHAR}</button>
        ${imagem}
        <div class="modal__corpo">
            <p class="meta">${p.contexto}</p>
            <h2 id="modal-titulo">${p.titulo}</h2>
            <p class="modal__texto">${p.texto}</p>
            ${estudos}
            <ul class="tags modal__tags">${tags}</ul>
            <div class="hero__acoes modal__links">${links}</div>
        </div>`;
}

/* Delegação de eventos: continua funcionando mesmo após atualizar o conteúdo da grade. */
document.addEventListener("click", (evento) => {
    const botao = evento.target.closest?.("[data-projeto]");
    if (!botao || !modal) return;

    const dados = projetos[botao.dataset.projeto];
    if (!dados) return;

    montarModal(dados);
    modal.showModal();
    modal.scrollTop = 0;
    document.body.classList.add("modal-aberto");
});

if (modal) {
    modal.addEventListener("click", (evento) => {
        if (evento.target === modal || evento.target.closest?.(".modal__fechar")) {
            modal.close();
        }
    });

    modal.addEventListener("close", () => {
        document.body.classList.remove("modal-aberto");

        /* O dialog devolve o foco ao botão que o abriu. Removê-lo evita
           que :focus-within mantenha um card preso no estado de destaque. */
        requestAnimationFrame(() => {
            const elementoFocado = document.activeElement;
            if (elementoFocado?.matches?.(".card__link")) {
                elementoFocado.blur();
            }
        });
    });
}



/* ---------- Filtros da galeria de projetos ---------- */
(() => {
    const grade = document.getElementById("grade-projetos");
    const botoes = document.querySelectorAll("[data-filtro]");
    if (!grade || !botoes.length) return;

    const cards = [...grade.querySelectorAll(".card")];
    const contador = document.querySelector(".projetos-contagem");

    function filtrar(categoria) {
        let visiveis = 0;
        cards.forEach((card) => {
            const categorias = (card.dataset.categoria || "").split(" ");
            const mostrar = categoria === "todos" || categorias.includes(categoria);
            card.hidden = !mostrar;
            if (mostrar) visiveis++;
        });
        if (contador) contador.textContent = `${visiveis} projeto(s)`;
        botoes.forEach((botao) => {
            const ativo = botao.dataset.filtro === categoria;
            botao.classList.toggle("ativo", ativo);
            botao.setAttribute("aria-pressed", String(ativo));
        });
    }

    botoes.forEach((botao) => botao.addEventListener("click", () => filtrar(botao.dataset.filtro)));
    filtrar("todos");
})();

/* ---------- Copiar e-mail de contato ---------- */
document.querySelectorAll("[data-copy-email]").forEach((botao) => {
    botao.addEventListener("click", async () => {
        const email = botao.dataset.copyEmail;
        const feedback = botao.parentElement.querySelector(".contato__feedback");
        try {
            await navigator.clipboard.writeText(email);
            if (feedback) feedback.textContent = "E-mail copiado.";
            const textoOriginal = botao.textContent;
            botao.textContent = "Copiado!";
            setTimeout(() => { botao.textContent = textoOriginal; }, 1800);
        } catch {
            if (feedback) feedback.textContent = `Copie este endereço: ${email}`;
        }
    });
});

/* ---------- Luz ambiente que acompanha o ponteiro ---------- */
(() => {
    const movimentoReduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dispositivoComPonteiro = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (movimentoReduzido || !dispositivoComPonteiro) return;

    let alvoX = window.innerWidth * 0.5;
    let alvoY = window.innerHeight * 0.35;
    let atualX = alvoX;
    let atualY = alvoY;
    let animacaoAtiva = false;

    function animar() {
        atualX += (alvoX - atualX) * 0.24;
        atualY += (alvoY - atualY) * 0.24;

        document.documentElement.style.setProperty("--luz-x", `${atualX}px`);
        document.documentElement.style.setProperty("--luz-y", `${atualY}px`);

        if (Math.abs(alvoX - atualX) > 0.4 || Math.abs(alvoY - atualY) > 0.4) {
            requestAnimationFrame(animar);
        } else {
            animacaoAtiva = false;
        }
    }

    window.addEventListener("pointermove", (evento) => {
        if (evento.pointerType === "touch") return;

        alvoX = evento.clientX;
        alvoY = evento.clientY;
        document.body.classList.add("luz-ativa");

        if (!animacaoAtiva) {
            animacaoAtiva = true;
            requestAnimationFrame(animar);
        }
    }, { passive: true });

    document.documentElement.addEventListener("pointerleave", () => {
        document.body.classList.remove("luz-ativa");
    });
})();
