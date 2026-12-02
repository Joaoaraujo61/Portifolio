/* Dados dos projetos exibidos no modal. Para editar um texto ou link, altere aqui. */
const projetos = {
    ytdw: {
        titulo: "Baixador de Vídeos",
        contexto: "Projeto pessoal",
        imagem: "assets/ytdw.png",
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
        titulo: "Bot Telegram",
        contexto: "Projeto de extensão",
        imagem: "assets/bot-telegram.png",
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
        titulo: "Conversor de Moedas",
        contexto: "Desafio do Oracle Next Education",
        imagem: "assets/conversor.png",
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
        titulo: "Login Responsivo",
        contexto: "Projeto de front-end",
        imagem: "assets/login.png",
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
        titulo: "Calculadora",
        contexto: "Projeto de estudo",
        imagem: "assets/calculator.png",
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

const ICONE_GITHUB = '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';
const ICONE_EXTERNO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';
const ICONE_FECHAR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

const modal = document.getElementById("modal");

function montarModal(p) {
    const lista = p.praticei.map((i) => `<li>${i}</li>`).join("");
    const tags = p.tags.map((t) => `<li>${t}</li>`).join("");
    const links = p.links
        .map((l, i) => {
            const classe = i === 0 ? "botao" : "botao botao--neutro";
            const icone = l.github ? ICONE_GITHUB : ICONE_EXTERNO;
            return `<a class="${classe}" href="${l.url}" target="_blank" rel="noopener">${icone}${l.rotulo}</a>`;
        })
        .join("");

    modal.innerHTML = `
        <button type="button" class="modal__fechar" aria-label="Fechar">${ICONE_FECHAR}</button>
        <div class="modal__img"><img src="${p.imagem}" alt="${p.alt}"></div>
        <div class="modal__corpo">
            <p class="meta">${p.contexto}</p>
            <h2 id="modal-titulo">${p.titulo}</h2>
            <p class="modal__texto">${p.texto}</p>
            <h3 class="modal__sub">O que pratiquei</h3>
            <ul class="lista">${lista}</ul>
            <ul class="tags modal__tags">${tags}</ul>
            <div class="hero__acoes modal__links">${links}</div>
        </div>`;
}

document.querySelectorAll("[data-projeto]").forEach((botao) => {
    botao.addEventListener("click", () => {
        const dados = projetos[botao.dataset.projeto];
        if (!dados || !modal) return;
        montarModal(dados);
        modal.showModal();
        modal.scrollTop = 0;
        document.body.classList.add("modal-aberto");
    });
});

if (modal) {
    modal.addEventListener("click", (e) => {
        if (e.target === modal || e.target.closest(".modal__fechar")) modal.close();
    });
    modal.addEventListener("close", () => document.body.classList.remove("modal-aberto"));
}


/* ---------- Luz ambiente que acompanha o ponteiro ---------- */
(() => {
    const movimentoReduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dispositivoComPonteiro = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (movimentoReduzido || !dispositivoComPonteiro) return;

    const luz = document.createElement("div");
    luz.className = "cursor-luz";
    luz.setAttribute("aria-hidden", "true");
    document.body.appendChild(luz);

    let alvoX = window.innerWidth / 2;
    let alvoY = window.innerHeight / 2;
    let atualX = alvoX;
    let atualY = alvoY;
    let animacaoAtiva = false;

    function animar() {
        atualX += (alvoX - atualX) * 0.085;
        atualY += (alvoY - atualY) * 0.085;

        luz.style.transform = `translate3d(${atualX}px, ${atualY}px, 0) translate(-50%, -50%)`;

        if (Math.abs(alvoX - atualX) > 0.5 || Math.abs(alvoY - atualY) > 0.5) {
            requestAnimationFrame(animar);
        } else {
            animacaoAtiva = false;
        }
    }

    window.addEventListener("pointermove", (evento) => {
        if (evento.pointerType === "touch") return;

        alvoX = evento.clientX;
        alvoY = evento.clientY;
        luz.classList.add("is-visivel");

        if (!animacaoAtiva) {
            animacaoAtiva = true;
            requestAnimationFrame(animar);
        }
    }, { passive: true });

    document.documentElement.addEventListener("pointerleave", () => {
        luz.classList.remove("is-visivel");
    });
})();
